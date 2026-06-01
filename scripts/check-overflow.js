#!/usr/bin/env node
/**
 * check-overflow.js — slide guardrail
 *
 * Loads a rendered Marp HTML deck in headless Chromium and reports:
 *   - any slide whose content overflows the 1280x720 canvas
 *   - any text element whose foreground/background contrast is too low to read
 *
 * Usage:
 *   node scripts/check-overflow.js [path/to/slide-deck.html]
 *
 * Exit codes:
 *   0  no issues
 *   1  one or more slides failed
 *   2  setup error (missing browser, html not found, etc.)
 */

const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { pathToFileURL } = require('node:url');

const DEFAULT_HTML = path.join('docs', 'marp', 'dist', 'slide-deck.html');
const OVERFLOW_TOLERANCE_PX = 2; // sub-pixel rounding slack

function findChromeExecutable() {
    const cacheDir = path.join(os.homedir(), '.cache', 'puppeteer', 'chrome');
    if (!fs.existsSync(cacheDir)) return null;
    const builds = fs.readdirSync(cacheDir)
        .filter((d) => d.startsWith('win64-') || d.startsWith('mac-') || d.startsWith('linux-'))
        .sort()
        .reverse();
    for (const build of builds) {
        const candidates = [
            path.join(cacheDir, build, 'chrome-win64', 'chrome.exe'),
            path.join(cacheDir, build, 'chrome-linux64', 'chrome'),
            path.join(cacheDir, build, 'chrome-mac-x64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
            path.join(cacheDir, build, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
        ];
        for (const c of candidates) {
            if (fs.existsSync(c)) return c;
        }
    }
    return null;
}

async function main() {
    const htmlArg = process.argv[2] || DEFAULT_HTML;
    const htmlPath = path.resolve(htmlArg);
    if (!fs.existsSync(htmlPath)) {
        console.error(`[check-overflow] html not found: ${htmlPath}`);
        console.error('[check-overflow] hint: run `npm run marp:html` first');
        process.exit(2);
    }

    let puppeteer;
    try {
        puppeteer = require('puppeteer-core');
    } catch {
        console.error('[check-overflow] puppeteer-core is not installed');
        process.exit(2);
    }

    const executablePath = findChromeExecutable();
    if (!executablePath) {
        console.error('[check-overflow] no chromium found in ~/.cache/puppeteer/chrome');
        console.error('[check-overflow] hint: run `npx puppeteer browsers install chrome`');
        process.exit(2);
    }

    const browser = await puppeteer.launch({
        executablePath,
        headless: 'new',
        args: ['--no-sandbox', '--disable-dev-shm-usage'],
    });

    try {
        const page = await browser.newPage();
        await page.setViewport({ width: 1400, height: 900, deviceScaleFactor: 1 });
        await page.goto(pathToFileURL(htmlPath).href, { waitUntil: 'networkidle0' });

        const report = await page.evaluate((tolerance) => {
            // --- helpers (run in page context) ---
            function parseColor(str) {
                if (!str) return null;
                const m = str.match(/rgba?\(([^)]+)\)/);
                if (!m) return null;
                const parts = m[1].split(',').map((s) => parseFloat(s.trim()));
                const [r, g, b, a = 1] = parts;
                return { r, g, b, a };
            }
            function blend(fg, bg) {
                // composite fg over bg (both rgba 0-255 / alpha 0-1)
                const a = fg.a + bg.a * (1 - fg.a);
                if (a === 0) return { r: 0, g: 0, b: 0, a: 0 };
                return {
                    r: (fg.r * fg.a + bg.r * bg.a * (1 - fg.a)) / a,
                    g: (fg.g * fg.a + bg.g * bg.a * (1 - fg.a)) / a,
                    b: (fg.b * fg.a + bg.b * bg.a * (1 - fg.a)) / a,
                    a,
                };
            }
            function effectiveBackground(el) {
                // walk up the tree compositing background-color layers until opaque.
                let acc = { r: 0, g: 0, b: 0, a: 0 };
                let node = el;
                while (node && node.nodeType === 1) {
                    const bg = parseColor(getComputedStyle(node).backgroundColor);
                    if (bg && bg.a > 0) {
                        acc = blend(acc, bg);
                        if (acc.a >= 0.999) break;
                    }
                    node = node.parentElement;
                }
                if (acc.a < 0.999) {
                    // assume white page background
                    acc = blend(acc, { r: 255, g: 255, b: 255, a: 1 });
                }
                return acc;
            }
            function relLuminance({ r, g, b }) {
                const f = (c) => {
                    const cs = c / 255;
                    return cs <= 0.03928 ? cs / 12.92 : Math.pow((cs + 0.055) / 1.055, 2.4);
                };
                return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
            }
            function contrastRatio(a, b) {
                const la = relLuminance(a);
                const lb = relLuminance(b);
                const [hi, lo] = la > lb ? [la, lb] : [lb, la];
                return (hi + 0.05) / (lo + 0.05);
            }
            function colorKey(c) {
                return `${Math.round(c.r)},${Math.round(c.g)},${Math.round(c.b)}`;
            }
            function hasOwnText(el) {
                for (const node of el.childNodes) {
                    if (node.nodeType === 3 && node.textContent.trim().length > 0) return true;
                }
                return false;
            }
            // WCAG AA: 4.5 for normal text, 3.0 for large text (>=24px or >=18.66px bold).
            // We use a looser 2.5 floor here because slides have very large display type and the
            // intent is "catch invisible text", not enforce full WCAG.
            const CONTRAST_FLOOR = 2.5;

            const overflows = [];
            const contrastIssues = [];
            const sections = Array.from(document.querySelectorAll('section'));
            sections.forEach((section, index) => {
                // overflow check: marp pins each section to 1280x720 with overflow:hidden,
                // so scrollHeight/scrollWidth reflect real content size even when clipped.
                const overY = section.scrollHeight - section.clientHeight;
                const overX = section.scrollWidth - section.clientWidth;
                const headingEl = section.querySelector('h1, h2, h3');
                const heading = headingEl ? headingEl.textContent.trim().slice(0, 80) : '(no heading)';
                if (overY > tolerance || overX > tolerance) {
                    overflows.push({
                        index: index + 1,
                        heading,
                        overflowY: Math.max(0, overY),
                        overflowX: Math.max(0, overX),
                        clientHeight: section.clientHeight,
                        scrollHeight: section.scrollHeight,
                    });
                }

                // contrast check: any element with direct text children whose fg vs effective bg
                // is below the floor. SVG <text> is included; <svg> children inherit from <svg>.
                const textBearing = section.querySelectorAll('*');
                const seen = new Map();
                textBearing.forEach((el) => {
                    if (!hasOwnText(el)) return;
                    // skip purely decorative aria-hidden nodes
                    if (el.getAttribute('aria-hidden') === 'true') return;
                    const cs = getComputedStyle(el);
                    if (cs.visibility === 'hidden' || cs.display === 'none' || parseFloat(cs.opacity) === 0) return;
                    // svg <text> uses fill, not color
                    const isSvgText = el.namespaceURI === 'http://www.w3.org/2000/svg';
                    const fgRaw = isSvgText ? (cs.fill || cs.color) : cs.color;
                    const fg = parseColor(fgRaw);
                    if (!fg || fg.a === 0) return;
                    const bg = effectiveBackground(el);
                    const fgOpaque = fg.a < 1 ? blend(fg, bg) : fg;
                    const ratio = contrastRatio(fgOpaque, bg);
                    if (ratio < CONTRAST_FLOOR) {
                        const sample = (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60);
                        if (!sample) return;
                        const key = `${colorKey(fgOpaque)}|${colorKey(bg)}|${sample}`;
                        if (seen.has(key)) return;
                        seen.set(key, true);
                        contrastIssues.push({
                            index: index + 1,
                            heading,
                            ratio: Math.round(ratio * 100) / 100,
                            fg: `rgb(${colorKey(fgOpaque)})`,
                            bg: `rgb(${colorKey(bg)})`,
                            tag: el.tagName.toLowerCase(),
                            sample,
                        });
                    }
                });
            });
            return { total: sections.length, overflows, contrastIssues };
        }, OVERFLOW_TOLERANCE_PX);

        const { total, overflows, contrastIssues } = report;
        const ok = overflows.length === 0 && contrastIssues.length === 0;
        if (ok) {
            console.log(`[check-slides] ok — ${total} slide(s), no overflow or contrast issues`);
            process.exit(0);
        }

        if (overflows.length > 0) {
            console.error(`[check-slides] FAIL — ${overflows.length} of ${total} slide(s) overflow:`);
            for (const o of overflows) {
                const dims = `+${o.overflowY}px tall, +${o.overflowX}px wide (content ${o.scrollHeight}px in ${o.clientHeight}px box)`;
                console.error(`  slide ${o.index}: "${o.heading}" — ${dims}`);
            }
        }
        if (contrastIssues.length > 0) {
            console.error(`[check-slides] FAIL — ${contrastIssues.length} unreadable text element(s) (contrast < 2.5):`);
            for (const c of contrastIssues) {
                console.error(`  slide ${c.index}: "${c.heading}" — <${c.tag}> ratio ${c.ratio} fg ${c.fg} on bg ${c.bg} — "${c.sample}"`);
            }
        }
        process.exit(1);
    } finally {
        await browser.close();
    }
}

main().catch((err) => {
    console.error('[check-overflow] unexpected error:', err);
    process.exit(2);
});
