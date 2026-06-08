### Requirement: faithful opening/closing slides
The change SHALL import the exact opening and closing slides from `docs/delawareTechEvent_presentor_2026.pptx` and place them at `docs/marp/assets/opening.png` and `docs/marp/assets/closing.png`. The Markdown deck SHALL reference these images for opening and closing hero slides.

### Requirement: delaware logo on content slides
All content slides (non-hero) SHALL display the delaware logo in the bottom-right corner. The opening and closing hero slides SHALL NOT show the logo.

### Requirement: pagination + tagline
The deck SHALL place the page number on the bottom-left and the tagline `we commit. we deliver.` immediately to its right on all non-hero slides.

### Requirement: concise slides + notes
Slides SHALL contain concise key text only. Any explanatory clause following an em dash or semicolon SHALL be moved into speaker notes (HTML comment notes) and not visible on the slide.
