#!/usr/bin/env node
/**
 * pre-commit-marp.js — git pre-commit gate
 *
 * Runs the marp smoke test only when slide sources, theme, diagrams, or the
 * check-overflow script itself are staged. Keeps unrelated commits fast.
 */

const { execSync, spawnSync } = require('node:child_process');

function staged() {
    try {
        const out = execSync('git diff --cached --name-only --diff-filter=ACMR', { encoding: 'utf8' });
        return out.split('\n').map((s) => s.trim()).filter(Boolean);
    } catch {
        return [];
    }
}

const files = staged();
const triggers = [
    /^docs\/marp\/.*\.md$/i,
    /^docs\/marp\/themes\//i,
    /^docs\/marp\/diagrams\//i,
    /^docs\/marp\/assets\//i,
    /^scripts\/check-overflow\.js$/i,
];
const needsCheck = files.some((f) => triggers.some((re) => re.test(f)));

if (!needsCheck) {
    process.exit(0);
}

console.log('[pre-commit] slide files changed — running `npm run marp:smoke`');
const r = spawnSync('npm', ['run', 'marp:smoke'], { stdio: 'inherit', shell: true });
process.exit(r.status ?? 1);
