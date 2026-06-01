# Slides and MARP notes

This repository includes a MARP-compatible slide deck at `docs/marp/slide-deck.md` and a lightweight theme in `docs/marp/theme.css`.

Build commands

```powershell
npm install
npm run slides:build
```

This will produce `docs/marp/slide-deck.html` and `docs/marp/slide-deck.pdf` (if `--pdf` is used).

Tips

- Keep slides as Markdown for quick editing. MARP supports speaker notes via `<!-- note: ... -->` or `???` syntax.
- Use `--allow-local-files` when including local images or a theme CSS.
- If you want automatic PDF export, consider adding `puppeteer` or using `marp-cli --pdf` in CI with Chromium available.
