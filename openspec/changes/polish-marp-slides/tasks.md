## Phases

### Phase 1 — Source Preparation & Assets
- [x] Export opening slide from `docs/delawareTechEvent_presentor_2026.pptx` → `docs/marp/dist/slide.001.png`
- [x] Export closing slide → `docs/marp/dist/slide.043.png`

---

### Phase 2 — Theme & Styling Setup
- [x] Update `docs/marp/themes/delaware.css`
  - [x] Remove forced lowercase
  - [x] Add logo positioning
  - [x] Add pagination layout

---

### Phase 3 — Content Structure & Deck Editing
- [x] Edit `docs/marp/slide-deck.md`
  - [x] Place opening image
  - [x] Move **Who am I** after opening slide
  - [x] Add **Learn more** before closing slide
  - [x] Move explanatory text to notes
  - [x] Improve capitalization

---

### Phase 4 — Build & Generate Output
- [x] Run build commands
  - [x] `npm ci`
  - [x] `npm run marp:all`
- [x] Generate `docs/marp/dist/slide-deck.pptx`
- [x] Verify layout

---

### Phase 5 — Manual Visual Review & Polish

#### 5.1 Structure & Slide Ordering
- [x] Ensure opening/closing slides are correctly copied and referenced
- [x] Move **Who am I** after opening slide
- [x] Move **Learn more** before closing slide

#### 5.2 Branding & Layout Consistency
- [x] Verify delaware logo on all non-opening/closing slides
- [x] Apply `no-logo` class where needed
- [ ] Ensure page number + tagline ("we commit. we deliver.") on non-hero slides
 - [x] Ensure page number + tagline ("we commit. we deliver.") on non-hero slides

#### 5.3 Content Quality
- [ ] Move explanatory text to notes
- [ ] Break long paragraphs or split slides
- [ ] Move text after tables to new slides when useful
- [x] Fix sentence/title capitalization
- [x] Restore acronym capitalization (EaC, AI, CI)

#### 5.4 Visual Design Improvements
- [ ] Improve bullet layouts (cards, columns, visuals)
- [ ] Review and rewrite analogies
- [ ] Split section-opening slides into atomic paragraphs
- [ ] Add incremental reveals / emphasis
- [ ] Improve visuals and alignment

#### 5.5 Fidelity & PowerPoint Output
- [ ] Ensure editable PPTX output is correct
- [ ] Replace slides requiring pixel-perfect fidelity with exported images
- [ ] Manually inspect final PPTX

---

### Phase 6 — Finalization
- [ ] Mark change as apply-ready