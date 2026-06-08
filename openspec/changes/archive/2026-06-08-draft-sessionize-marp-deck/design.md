## Context

The repo already contains a thin Marp deck (`docs/marp/slide-deck.md`) with a generic dark/purple theme (`docs/marp/theme.css`) and a Marp quick-reference (`docs/marp.md`). The Sessionize abstract in `docs/sessionize.md` defines the talk's narrative and four explicit takeaways. delaware brand rules live in `.github/prompts/skills/delaware-brand-guidelines/SKILL.md` and dictate a lowercase brand voice, a red-led palette, Mulish/Century Gothic typography, and the "we commit. we deliver." tagline.

`@marp-team/marp-cli` (current at ≥ 4.x) supports output families including HTML (`--html`), PDF (`--pdf`), and PPTX (`--pptx`). PDF/PPTX rendering relies on a bundled or system Chromium. The Marp VS Code extension is the recommended authoring tool for live preview.

## Goals / Non-Goals

**Goals:**
- Produce a presentation-ready first draft deck for the Sessionize talk that follows the four-takeaway structure.
- Ship a reusable delaware-branded Marp theme as a separate CSS file so future decks can simply set `theme: delaware`.
- Provide one-command, repeatable export to every Marp-supported format.
- Keep the change scoped to docs and tooling — no application code is touched.

**Non-Goals:**
- Final speaker notes, demo recordings, or video assets.
- Localised versions of the deck (e.g., Heiti TC for Chinese).
- A full delaware logo asset pipeline — the deck uses the tagline footer and palette only; the logotype is referenced textually until an approved logo asset is supplied.
- Replacing or deleting the existing `docs/marp/theme.css` (kept for backwards reference; the deck switches to the new theme).

## Decisions

### Decision: Ship the brand theme as a standalone CSS file
Place the theme at `docs/marp/themes/delaware.css` and reference it from front matter as `theme: ./themes/delaware.css` (Marp resolves relative paths when the CLI is run from the repo root with `--theme-set`). The CLI scripts will pass `--theme-set docs/marp/themes` so `theme: delaware` resolves by name.
- **Alternative considered:** inline `style:` block in the deck front matter. Rejected — not reusable across decks and clutters the content file.

### Decision: Use Mulish (web) as the rendered font, with Century Gothic and Arial as system fallbacks
The brand guideline specifies Avenir Next as the primary typeface but acknowledges Mulish as the web fallback. Marp renders to HTML, so Mulish is the correct first system fallback. The theme will `@import` Mulish from Google Fonts when exporting to HTML and keep Century Gothic/Arial as offline fallbacks for PDF/PPTX rendering.
- **Alternative considered:** bundle Mulish as a local `@font-face`. Deferred — adds binary assets; the `@import` keeps the change text-only and the fallback chain is acceptable for PDF/PPTX.

### Decision: Lowercase headings enforced via theme CSS
The theme applies `text-transform: lowercase` to `h1`, `h2`, `h3` so authors cannot accidentally break the brand voice. Authors are still expected to write lowercase in source for accessibility/screen-reader consistency.
- **Alternative considered:** lint rule. Rejected — out of scope; CSS enforcement is sufficient for a draft.

### Decision: Multi-format exports driven by npm scripts, output to `docs/marp/dist/`
Three leaf scripts (`marp:html`, `marp:pdf`, `marp:pptx`) plus an aggregate `marp:all`. `dist/` is gitignored.
- **Alternative considered:** a single script with environment-variable switches. Rejected — discoverability via `npm run` is better.

### Decision: Keep `@marp-team/marp-cli` as a devDependency, invoke via `npx`/npm scripts
Avoids requiring a global install and pins the version in `package-lock.json`.
- **Alternative considered:** GitHub Actions workflow. Out of scope for this draft; can be added later.

### Decision: Footer carries the delaware tagline; pagination on
`footer: 'we commit. we deliver.'` in front matter, styled by the theme in Primary Red, bold, lowercase. Hidden on the title slide via `<!-- _class: hero -->` directive that the theme styles to suppress the footer.

## Risks / Trade-offs

- **PDF/PPTX export requires Chromium** → Mitigation: `@marp-team/marp-cli` downloads its own; document the requirement in `docs/marp/README.md` and note the `--allow-local-files` flag for embedded assets.
- **Google Fonts `@import` fails offline** → Mitigation: Century Gothic and Arial are listed as fallbacks; document offline behaviour in the README.
- **No approved delaware logo asset is shipped** → Mitigation: the deck uses the tagline footer and brand palette only; a follow-up change can introduce a logo SVG once provided.
- **`text-transform: lowercase` in CSS can mangle code samples** → Mitigation: scope the rule to `h1, h2, h3` (and explicitly exclude `code`, `pre`); verified by review.
- **Rewriting `slide-deck.md` is breaking for anyone bookmarking specific lines** → Mitigation: called out as BREAKING in the proposal; the new outline is a strict superset of the previous content.

## Migration Plan

1. Land theme CSS first so preview works during deck rewrite.
2. Rewrite the deck against the new theme.
3. Add npm scripts and devDependency; run `npm install` to update the lockfile.
4. Run `npm run marp:all` locally to verify all four outputs succeed.
5. Update `.gitignore` and add `docs/marp/README.md`.

Rollback: revert the change commit. The previous `theme.css` is untouched and the previous deck content is recoverable from git history.

## Open Questions

- Should the deck embed an SVG of the delaware "d" logomark in the title slide footer? (Deferred until a brand-approved asset path is provided.)
- Do we want a JPEG export in addition to other formats? (Not requested; easy to add later.)
