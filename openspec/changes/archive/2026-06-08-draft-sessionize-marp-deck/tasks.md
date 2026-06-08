## 1. Theme

- [x] 1.1 Create `docs/marp/themes/delaware.css` with `/* @theme delaware */` directive, brand color CSS variables, Mulish `@import`, `text-transform: lowercase` for `h1`/`h2`/`h3` (excluding `code`/`pre`), Primary Red accents, Light Gray content background, Text Gray body, and footer styled in Primary Red bold lowercase
- [x] 1.2 Add a `.hero` section class in the theme that centers content and hides the footer for title/divider slides
- [x] 1.3 Verify no blue/navy/green hex values appear as accents in the theme

## 2. Deck content

- [x] 2.1 Rewrite `docs/marp/slide-deck.md` front matter: `marp: true`, `theme: delaware`, `size: 16:9`, `paginate: true`, `footer: 'we commit. we deliver.'`
- [x] 2.2 Author title slide (`<!-- _class: hero -->`) with lowercase session title and speaker context from `docs/sessionize.md`
- [x] 2.3 Author takeaway 1 slides: limitations of prompt-only workflows and the case for Everything-as-Code
- [x] 2.4 Author takeaway 2 slides: Spec-Driven Development concepts and how OpenSpec fits
- [x] 2.5 Author takeaway 3 slides: minimal OpenSpec example that versions and validates AI-generated behavior (reuse YAML excerpt or replace with an updated one)
- [x] 2.6 Author takeaway 4 slides: walkthrough of building MARP slides from markdown for fast iteration
- [x] 2.7 Author closing slide with the "we commit. we deliver." moment and links to `docs/openspec.md`, `docs/marp.md`
- [x] 2.8 Confirm every heading is lowercase and "delaware" is lowercase in every occurrence

## 3. Export tooling

- [x] 3.1 Add `@marp-team/marp-cli` to `package.json` `devDependencies` and run `npm install` to update the lockfile
- [x] 3.2 Add npm scripts: `marp:html`, `marp:pdf`, and `marp:pptx`, and aggregate `marp:all`, each invoking `marp` with `--theme-set docs/marp/themes`, `--allow-local-files`, input `docs/marp/slide-deck.md`, and output under `docs/marp/dist/`
- [x] 3.3 Add `docs/marp/dist/` to `.gitignore`

## 4. Documentation

- [x] 4.1 Create `docs/marp/README.md` covering: VS Code Marp extension preview, theme location, and how to run each export script
- [x] 4.2 Note the Chromium requirement for PDF/PPTX and the Google Fonts dependency for HTML preview

## 5. Verification

- [x] 5.1 Run `npm run marp:all` and confirm `docs/marp/dist/` contains `slide-deck.html`, `slide-deck.pdf`, and `slide-deck.pptx`
- [x] 5.2 Open the HTML export and visually confirm: Primary Red accents, lowercase headings, tagline footer, and no disallowed colors
- [x] 5.3 Run `openspec validate draft-sessionize-marp-deck` and resolve any issues
