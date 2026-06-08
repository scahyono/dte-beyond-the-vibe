## Why

The Sessionize talk "Beyond the Vibe: Architecting the Everything-as-Code (EaC) Future" (see `docs/sessionize.md`) needs a presentation-ready slide deck that follows delaware brand guidelines. The existing `docs/marp/slide-deck.md` is a thin outline with a generic purple/dark theme and does not reflect delaware brand voice, color palette, typography, or the four stated session takeaways. We need a versioned draft deck plus a delaware-branded Marp theme, exportable to every Marp-supported output format (HTML, PDF, and PPTX).

## What Changes

- Add a delaware-branded Marp theme CSS at `docs/marp/themes/delaware.css` implementing the brand palette (Primary Red `#C42828`, Dot Red `#EF463C`, Teal `#72C4BF`, Text Gray `#3C3C3C`, Light Gray `#F5F5F5`), Mulish typography with Century Gothic/Arial fallbacks, lowercase headlines, and the "we commit. we deliver." footer convention.
- Rewrite `docs/marp/slide-deck.md` as a draft deck covering all four Sessionize takeaways: prompt-only limitations, SDD + OpenSpec, a minimal OpenSpec example, and the MARP build walkthrough. Apply lowercase headlines, delaware tone, and the new theme.
- Add npm scripts in `package.json` to export the deck in every Marp-supported format: HTML, PDF, and PPTX. Outputs go to `docs/marp/dist/`.
- Add a short `docs/marp/README.md` documenting how to preview and export the deck.
- **BREAKING** for any downstream reader relying on the current `docs/marp/slide-deck.md` content — the deck is rewritten, not merely amended.

## Capabilities

### New Capabilities
- `sessionize-marp-deck`: Authoring, theming, and multi-format export of the Sessionize "Beyond the Vibe" presentation as a Marp deck branded per delaware guidelines.

### Modified Capabilities
<!-- None — no existing specs in openspec/specs/ to modify. -->

## Impact

- Files added: `docs/marp/themes/delaware.css`, `docs/marp/README.md`, `docs/marp/dist/` (gitignored).
- Files modified: `docs/marp/slide-deck.md`, `package.json` (scripts + devDependency on `@marp-team/marp-cli`), `.gitignore` (ignore `docs/marp/dist/`).
- Dependencies: adds `@marp-team/marp-cli` as a devDependency for repeatable exports; PPTX/PDF export uses the CLI's bundled Chromium.
- No runtime/application code is affected — this is a docs and content change.
