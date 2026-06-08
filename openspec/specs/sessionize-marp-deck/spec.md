## ADDED Requirements

### Requirement: Sessionize talk content coverage
The deck SHALL include slides covering each of the four Sessionize takeaways: (1) limitations of prompt-only workflows and why Everything-as-Code is needed, (2) Spec-Driven Development concepts and how OpenSpec fits, (3) a minimal OpenSpec example that versions and validates AI-generated behavior, and (4) a walkthrough of building MARP slides from markdown for fast iteration.

#### Scenario: Each takeaway has a dedicated section
- **WHEN** a reviewer reads `docs/marp/slide-deck.md`
- **THEN** there is at least one slide whose heading or content explicitly addresses each of the four takeaways in the order listed above

#### Scenario: Title slide identifies the session
- **WHEN** the deck is rendered
	- **THEN** the first slide displays the session title "beyond the vibe: architecting the everything-as-code (EaC) future" in lowercase and the speaker context from `docs/sessionize.md`

### Requirement: delaware brand compliance
The deck and its theme SHALL conform to the cross-format delaware brand guidelines at `.github/prompts/skills/delaware-brand-guidelines/SKILL.md`.

#### Scenario: Lowercase "delaware" and headlines
- **WHEN** the deck source is inspected
- **THEN** every occurrence of the company name is rendered as "delaware" (lowercase) and every slide headline (`#`, `##`, `###`) is written in lowercase

#### Scenario: Brand color palette in the theme
- **WHEN** `docs/marp/themes/delaware.css` is inspected
- **THEN** it defines CSS custom properties for Primary Red `#C42828`, Dot Red `#EF463C`, Sub Red 1 `#EE7684`, Sub Red 2 `#941914`, Teal `#72C4BF`, Purple `#AD9BCB`, Text Gray `#3C3C3C`, Mid Gray `#999999`, Light Gray `#F5F5F5`, and White `#FFFFFF`, and applies Primary Red as the dominant accent

#### Scenario: Typography stack with web fallbacks
- **WHEN** the delaware theme is loaded
- **THEN** body and heading fonts resolve to `"Avenir Next", "Mulish", "Century Gothic", Arial, sans-serif` and headings render in lowercase via the theme

#### Scenario: Tagline footer present
- **WHEN** the deck is rendered with pagination
- **THEN** each non-title slide displays the footer text "we commit. we deliver." in Primary Red, lowercase, bold

#### Scenario: No disallowed accent colors
- **WHEN** the deck source and theme are inspected
- **THEN** no blue, navy, or green hex values are used as primary accents (links and interactive elements use Dot Red `#EF463C` or Teal `#72C4BF`)

### Requirement: Marp front matter selects delaware theme
The deck file SHALL declare Marp front matter that enables Marp, selects the delaware theme, sets a 16:9 size, and enables pagination.

#### Scenario: Front matter is valid
- **WHEN** the first lines of `docs/marp/slide-deck.md` are read
- **THEN** the YAML front matter contains `marp: true`, `theme: delaware` (or a path that resolves to `docs/marp/themes/delaware.css`), `size: 16:9`, `paginate: true`, and a `footer` that displays the delaware tagline

### Requirement: Multi-format export scripts
The repository SHALL provide npm scripts that export the deck to every output format supported by `@marp-team/marp-cli`: HTML, PDF, and PPTX. Outputs SHALL be written under `docs/marp/dist/`.

#### Scenario: Scripts exist in package.json
- **WHEN** `package.json` is inspected
- **THEN** it defines scripts named `marp:html`, `marp:pdf`, `marp:pptx`, and an aggregate `marp:all` that invokes the previous three

#### Scenario: Aggregate export produces all formats
- **WHEN** a developer runs `npm run marp:all`
- **THEN** `docs/marp/dist/` contains `slide-deck.html`, `slide-deck.pdf`, and `slide-deck.pptx`

#### Scenario: Marp CLI is a tracked dev dependency
- **WHEN** `package.json` is inspected
- **THEN** `@marp-team/marp-cli` appears under `devDependencies`

### Requirement: Repository hygiene for generated artifacts
Generated export artifacts SHALL NOT be committed.

#### Scenario: dist folder is ignored
- **WHEN** `.gitignore` is inspected
- **THEN** it contains a rule that excludes `docs/marp/dist/`

### Requirement: Authoring documentation
The repository SHALL document how to preview and export the deck.

#### Scenario: README describes preview and export
- **WHEN** a reader opens `docs/marp/README.md`
- **THEN** it explains how to preview the deck with the Marp VS Code extension and how to run each of the `marp:html`, `marp:pdf`, `marp:pptx`, and `marp:all` scripts
