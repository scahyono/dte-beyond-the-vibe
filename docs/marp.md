# Marp — Quick Reference

Marp (Markdown Presentation Ecosystem) turns Markdown into slide decks.
This file is a concise cheat-sheet for creating, theming, and exporting Marp slides.

## Install
- CLI (local): `npx @marp-team/marp-cli`
- CLI (global): `npm install -g @marp-team/marp-cli`
- Editor: use the "Marp for VS Code" extension for live preview and export.

## Basic slide file
Start with front matter to enable Marp features:

---
marp: true
theme: default
paginate: true
---

# Slide 1

---

## Slide 2

- Use `---` to separate slides.
- Use standard Markdown for content, lists, images, and code blocks.

## Theming
- Reference a theme in front matter with `theme:` (built-in name or relative CSS file).
- Example: `theme: ./theme.css` (see `docs/marp/theme.css`).

## Exporting
- Export to HTML/PDF using the CLI. Examples:

```
# PDF via npx
npx @marp-team/marp-cli slides.md --pdf -o slides.pdf

# If installed globally
marp slides.md --pdf -o slides.pdf
```

## Tips
- Keep slides concise; one idea per slide.
- Use code fences for code examples and `![alt](path)` for images.
- Use the VS Code Marp extension for live preview and quick exports.

## Links
- Official site and docs: https://marp.app

## Local assets
- Example slide deck in this repo: docs/marp/slide-deck.md
- Theme file: docs/marp/theme.css
