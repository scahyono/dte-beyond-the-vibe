## Design

This change updates the Marp theme and deck source so the slide exports match the event assets.

Key design decisions:
- Use `docs/marp/themes/delaware.css` to display the logo on the bottom-right (CSS pseudo-element). Hero slides (`.hero`) hide the logo.
- Move pagination to the left and the tagline to sit next to the page number.
- Keep slide content concise; move longer explanations into HTML comment notes following the slide.

Developer notes:
- The theme file already exists and will be updated to remove forced lowercase transformation.
- The final PPTX will be generated via `npm run marp:all` and placed in `docs/marp/dist/`.
