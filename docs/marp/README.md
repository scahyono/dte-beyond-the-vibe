# marp slide deck — beyond the vibe

This folder holds the Sessionize talk deck and its delaware-branded Marp theme.

## files

- `slide-deck.md` — the deck source (markdown + Marp front matter)
- `themes/delaware.css` — the delaware brand theme (`/* @theme delaware */`)
- `theme.css` — legacy purple/dark theme, kept for reference; not used by the deck
- `dist/` — generated exports (gitignored)

## preview

The fastest loop is the **Marp for VS Code** extension:

1. Install the extension: `marp-team.marp-vscode`.
2. Open `slide-deck.md`.
3. Use the Marp preview pane (top-right icon) for live rendering.

VS Code resolves `theme: delaware` once the theme file is registered. If your
workspace settings don't already include it, add:

```json
"markdown.marp.themes": [
  "./docs/marp/themes/delaware.css"
]
```

## export (every Marp-supported format)

From the repo root:

```powershell
npm install            # one-time
npm run marp:all       # html + pdf + pptx + per-slide png
```

Individual targets:

| script           | output                                       |
| ---------------- | -------------------------------------------- |
| `npm run marp:html` | `docs/marp/dist/slide-deck.html`           |
| `npm run marp:pdf`  | `docs/marp/dist/slide-deck.pdf`            |
| `npm run marp:pptx` | `docs/marp/dist/slide-deck.pptx`           |
| `npm run marp:png`  | `docs/marp/dist/slide-deck.NNN.png` (one per slide) |
| `npm run marp:all`  | all of the above                           |

## requirements & caveats

- **Node.js** 18+ (whatever `@marp-team/marp-cli` supports).
- **Chromium**: PDF, PPTX, and PNG exports use a headless Chromium that
  `@marp-team/marp-cli` will download on first use. If your environment blocks
  that download, set `CHROME_PATH` to a local Chrome/Edge binary before
  running the scripts.
- **Google Fonts (Mulish)**: the theme `@import`s Mulish from Google Fonts for
  HTML/preview rendering. PDF/PPTX exports embed text using the resolved font
  set; offline machines fall back to Century Gothic → Arial (the next entries
  in the brand-approved font stack).

## authoring rules (delaware brand)

The deck is governed by the cross-format brand guidelines at
`.github/prompts/skills/delaware-brand-guidelines/SKILL.md`. Key points:

- "delaware" is always lowercase, including in headings.
- Headlines (`#`, `##`, `###`) are lowercase; the theme also enforces this in CSS.
- Primary Red `#C42828` is the dominant accent; never use blue/navy/green as
  primary accents.
- The footer carries the tagline **"we commit. we deliver."** in Primary Red.
- For divider/title slides, add `<!-- _class: hero -->` (red background, no footer).
- For dark divider slides, add `<!-- _class: invert -->`.
