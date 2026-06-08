## Why
The current Marp slide deck needs brand-compliant polish and layout adjustments for a live presentation. We have a presenter PPTX with a canonical opening and closing slide; the Markdown deck should reference those slides and use the delaware logo consistently.

## What
- Import the opening and closing slides from `docs/delawareTechEvent_presentor_2026.pptx` into `docs/marp/assets/opening.png` and `docs/marp/assets/closing.png`.
- Add the delaware logo to the bottom-right of all non-opening/closing slides.
- Move the page number to the bottom-left beside the tagline and ensure both show in all slides except hero slides.
- Reorder slides so `Who am I` follows the opening; `Learn more` precedes the closing.
- Move explanatory text (after em dash or semicolon) into speaker notes and keep slides concise.
- Fix capitalization of titles and restore acronym capitalization.
- Produce an editable PPTX at `docs/marp/dist/slide-deck.pptx`.

Location: `openspec/changes/polish-marp-slides/`
