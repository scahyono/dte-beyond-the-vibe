# Docs

This folder holds materials for the "Beyond the Vibe: Architecting the Everything-as-Code (EaC) Future" session and supporting artifacts.

- Session details: `docs/sessionize.md`
- Slide deck (MARP): `docs/marp/slide-deck.md`
- MARP theme/CSS: `docs/marp/theme.css`
- OpenSpec example and SDD notes: `docs/openspec/example.openspec.yaml`

Quick commands

Install dev dependencies and build slides (requires Node.js + npm):

```powershell
npm install
npm run slides:build
```

Or install `@marp-team/marp-cli` globally and run:

```powershell
npm i -g @marp-team/marp-cli
marp docs/marp/slide-deck.md --html --allow-local-files -o docs/marp/slide-deck.html
```

See `docs/slides.md` for tips on templates and exporting to PDF/HTML.
