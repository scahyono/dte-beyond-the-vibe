---
name: delaware-brand-guidelines
description: "delaware Consulting corporate brand identity and styling rules. Use this skill whenever creating, editing, or styling ANY deliverable for delaware or its clients — documents (docx), spreadsheets (xlsx), PDFs, web pages (HTML/React), emails, or visual artifacts. Triggers: any mention of 'delaware', 'delaware style', 'delaware brand', 'huisstijl', 'delaware document', 'delaware report', or when creating any client-facing or internal deliverable where the user works at delaware. Also trigger when the user asks to create ANY document, spreadsheet, web page, dashboard, or artifact — if the user works at delaware, this skill applies. This skill provides the brand constants (colors, fonts, voice, layout rules) that apply ACROSS all output types. For PowerPoint specifically, use the delaware-slidemaker skill instead, which already includes these brand rules plus presentation-specific workflows."
---

# delaware brand guidelines — cross-format skill

This skill codifies delaware's brand identity for use across all document and artifact types (except PowerPoint, which is handled by the delaware-slidemaker skill). Apply these rules whenever generating any deliverable for delaware.

---

## brand voice and naming

### the name "delaware"
- **Always lowercase "d"** — never "Delaware" in brand contexts.
- The only exception is when grammar absolutely requires a capital (start of a legal sentence), but even then delaware prefers lowercase.

### tagline
- **"we commit. we deliver."** — always lowercase, always with periods.
- Use as a closing statement, footer element, or standalone brand moment.
- Can be extended: "we commit to [specific promise]."

### headline style
- **Headlines and titles use lowercase, except acronyms and proper names** to mirror the logo.
- Body text and subheadings use normal sentence case.
- This applies across all formats: document headings, web headers, email subject lines in branded templates.

### brand tone
- Human, warm, quietly confident — never arrogant or corporate.
- Candid and dependable — say it like it is.
- Spirited and inventive — not stiff or formal.
- Core values: Entrepreneurship, Care, Team Spirit, Commitment, Respect.

---

## color palette

### primary colors

| Name | HEX | RGB | Usage |
|------|-----|-----|-------|
| Primary Red | `#C42828` | 196, 40, 40 | Main brand background, dominant accent, dividers, headers |
| Dot Red | `#EF463C` | 239, 70, 60 | Logo dot, secondary accent, highlights, hover states |
| Sub Red 1 | `#EE7684` | 238, 118, 132 | Light accents, pattern elements, chart secondary |
| Sub Red 2 | `#941914` | 148, 25, 20 | Deep contrast, dark overlays, emphasis on dark backgrounds |

For lighter background variants, use primary colors at **20% opacity**.

### secondary colors

| Name | HEX | RGB | Usage |
|------|-----|-----|-------|
| Teal | `#72C4BF` | 114, 196, 191 | Key complementary — callouts, stat boxes, icons, informational elements |
| Purple | `#AD9BCB` | 173, 155, 203 | Supporting accent, charts, variety in data visualization |

### neutral colors

| Name | HEX | RGB | Usage |
|------|-----|-----|-------|
| Text Gray | `#3C3C3C` | 60, 60, 60 | All body text, dark headings |
| Mid Gray | `#999999` | 153, 153, 153 | Captions, muted text, secondary labels |
| Light Gray | `#F5F5F5` | 245, 245, 245 | Subtle backgrounds, table backgrounds, borders |
| White | `#FFFFFF` | 255, 255, 255 | Page/slide backgrounds, text on dark backgrounds |

### gradient colors

Gradients at **135° angle**: Dot Red → Sub Red 1, Dot Red → Teal, Sub Red 2 → Dot Red, Purple → Purple (light to dark).

### color application rules

- **Content backgrounds**: White (default) or Light Gray for subtle contrast.
- **Brand/divider backgrounds**: Primary Red.
- **Data visualization cycle**: Primary Red → Dot Red → Teal → Purple → Mid Gray → Sub Red 1.
- **Key/primary data** in charts: always Primary Red or Dot Red.
- **Never** use blue, navy, or green as primary accent colors.

---

## typography

### primary typeface: Avenir Next

| Weight | Usage |
|--------|-------|
| Regular | Body text, general content |
| Medium | Subheadings, emphasis |
| Demi Bold | Labels, strong emphasis, navigation |
| Bold | Headlines, key statements |

### fallback fonts by format

| Context | Fallback Font |
|---------|---------------|
| Microsoft Office (Word, Excel) | **Century Gothic** |
| Web, landing pages, applications | **Mulish** |
| Email (HubSpot, Outlook templates) | **Verdana** |
| Chinese content | **Heiti TC** (Light & Medium) |

### typography rules

- **Headlines**: lowercase (mirroring the logo).
- **"delaware"**: always lowercase in body text and headings.
- **Body text**: normal sentence case.
- **"we commit. we deliver."**: always lowercase, bold.

### recommended sizing

| Element | Word/PDF | Web (HTML/React) |
|---------|----------|-------------------|
| Main title | 24–28pt | 2–2.5rem |
| Subtitle | 18–20pt | 1.25–1.5rem |
| Body text | 10–12pt | 1rem |
| Captions/footnotes | 8–9pt | 0.75–0.85rem |
| Stat callouts | 32–40pt | 3–4rem |

---

## logo rules

- **Preferred position**: top right corner. Alternatives: top left, bottom left, bottom right.
- **Isolation zone**: minimum 1× the height of the "d" character (preferred: 2×).
- **Minimum size**: 25mm width (print) / 70px (screen).
- **d logomark** can be used for profile images, internal docs, footers — but **must NOT appear on the same page as the full logotype**.
- **Logo colors**: Text Gray logotype + Dot Red dot (on light backgrounds); White logotype + White dot (on dark backgrounds).
- Never change, rotate, split, stretch, or recolor the logo.

---

## information design

### tables
- Header rows: Primary Red background with white text, or Dot Red background.
- Alternating row backgrounds: White / Light Gray.
- Text Gray for all table text.
- Simple tables can use a single secondary color without primary colors.

### charts and graphs
- Follow the data visualization color cycle: Primary Red → Dot Red → Teal → Purple → Mid Gray → Sub Red 1.
- Primary data series always in Primary Red or Dot Red.
- Labels in Text Gray, axis lines in Mid Gray.
- Use rounded shapes where possible.

---

## format-specific application

### Word documents (docx)
- **Font**: Century Gothic (fallback for Avenir Next).
- **Headings**: lowercase, Century Gothic Bold, Text Gray.
- **Body**: Century Gothic Regular, 10–12pt, Text Gray.
- **Accent color for borders/rules**: Primary Red.
- **Table headers**: Primary Red background, white text.
- **Callout boxes**: Teal or Light Gray background.
- **Footer**: "we commit. we deliver." in Primary Red, bold, small.
- **Page numbers**: Mid Gray.

### spreadsheets (xlsx)
- **Font**: Century Gothic, 10pt body.
- **Header row**: Primary Red background, white text, bold.
- **Alternating rows**: White / Light Gray.
- **Accent/totals**: Dot Red or Teal.
- **Data labels**: Text Gray.
- **Charts**: follow data viz color cycle.

### PDF documents
- Same rules as Word documents.
- CMYK for Primary Red in print: 16, 95, 87, 6.

### web / HTML / React artifacts
- **Heading font**: Mulish (with Century Gothic, Arial fallback).
- **Body font**: Mulish (with Century Gothic, Arial fallback).
- **Headlines**: lowercase, matching brand voice.
- **Primary accent**: `#C42828`.
- **Links/interactive**: `#EF463C` (Dot Red) or `#72C4BF` (Teal).
- **Hover states**: Dot Red.
- **Backgrounds**: White or `#F5F5F5`.
- **Rounded UI elements**: border-radius 6px+ (reflecting soft brand shapes).
- **Buttons**: Primary Red background with white text, rounded corners.
- **Cards/panels**: Light Gray background or white with subtle border.

### email templates
- **Font**: Verdana (email-safe fallback).
- **Brand header**: Primary Red.
- **CTA buttons**: Primary Red, rounded corners.
- **Footer**: "we commit. we deliver." + contact info.

---

## code constants

For CSS variables, JavaScript/Node constants, and copy-paste ready code snippets for document generation, read `references/code-constants.md`.

---

## imagery guidelines

- **People-focused**: relationships, emotion, interaction.
- **Realistic**: no overly stock-style imagery.
- **Vibrant and warm**: no dull or black-and-white.
- **Diverse**: different nationalities and cultures.
- Favor **round, soft shapes** — avoid sharp edges.
- **Icons**: two-tone color strokes with rounded edges. Primary Red + Dot Red. White icons on colored backgrounds.

---

## quick checklist (all formats)

- [ ] "delaware" is lowercase everywhere
- [ ] Headlines/titles are lowercase
- [ ] Correct font for the format (Century Gothic for Office, Mulish for web, Verdana for email)
- [ ] Primary Red `#C42828` is the dominant brand accent
- [ ] Text Gray `#3C3C3C` for all body text
- [ ] No non-brand colors (no blue, navy, or green as primary accents)
- [ ] "we commit. we deliver." present where appropriate (footers, closings)
- [ ] Rounded shapes preferred over sharp edges
- [ ] Data visualizations follow the brand color cycle
- [ ] Logo not modified, stretched, or recolored
- [ ] d logomark and full logotype never on the same page
