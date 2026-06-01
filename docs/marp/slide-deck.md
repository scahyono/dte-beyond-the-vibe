---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---

<!-- _class: hero -->

# beyond the vibe

## architecting the everything-as-code (eac) future

a session for builders shipping ai-assisted systems into production

---

<!-- _class: hero -->

## why this talk

vibe coding feels magical until the prototype meets production.
**everything-as-code is the trend.** spec-driven development and harness engineering
are how we turn it back into software engineering — before the code explosion buries us.

---

## what you'll take away

1. why prompt-only workflows hit a ceiling — and why everything-as-code (eac) is the trend, not the fix
2. **spec-driven development (sdd)** as the first engineering response — and where openspec fits
3. a minimal openspec example that versions and validates ai-generated behavior
4. **harness engineering** as the second response — orchestration, hooks, and ai quality gates around the loop
5. a walkthrough of building marp slides from markdown — the deck itself as code

---

## chapters

| # | chapter                                  | what it covers                                  |
| - | ---------------------------------------- | ----------------------------------------------- |
| 1 | the limits of prompt-only workflows      | vibe coding, the eac trend, the code explosion  |
| 2 | spec-driven development + openspec       | sdd in one slide, the openspec lifecycle        |
| 3 | a minimal openspec example               | a spec, a scenario, a ci-enforced contract      |
| 4 | harness engineering                      | prompts → context → harness, hooks, ai gates    |
| 5 | building marp slides from markdown       | this deck, in three commands                    |

---

<!-- _class: invert -->

## 1. the limits of prompt-only workflows

---

## everything-as-code (eac), the trend

> everything that shapes the system — prompts, agents, evals, infra —
> is now expressed as code, schema, or spec, and lives in the repo.

eac is **a description of where the industry is headed**, not a methodology.
it names the shift; it does not, by itself, tell you how to engineer it.

---

## the eac family — build & run

| artifact          | "as code" form                | tooling                      |
| ----------------- | ----------------------------- | ---------------------------- |
| software          | source files (now ai-drafted) | git, ci, code review         |
| infrastructure    | iac templates                 | terraform, bicep, pulumi     |
| configuration     | declarative configs           | kubernetes yaml, helm        |
| pipelines         | workflow files                | github actions, azure devops |
| policy / security | policy as code                | opa, sentinel                |

the "runtime" side: what gets deployed and how it runs.

---

## the eac family — knowledge & behavior

| artifact          | "as code" form           | tooling                    |
| ----------------- | ------------------------ | -------------------------- |
| documentation     | markdown                 | mkdocs, docusaurus         |
| diagrams          | text diagrams            | mermaid, plantuml, d2      |
| presentations     | slide markdown           | **marp** (this deck)       |
| specs & behavior  | structured specs         | **openspec**, json schema  |
| prompts & agents  | prompt / agent files     | prompt repos, agent yamls  |

the "thinking" side — if it shapes the system, it has an "as code" form.

---

## what every "as code" artifact shares

- **plain text** — diffable, reviewable, greppable
- **version-controlled** — git is the system of record
- **machine-validatable** — linters, schemas, ci gates
- **declarative-leaning** — describe the *what*, let tools handle the *how*
- **composable** — one source feeds many outputs (docs site, diagrams, slides, deployments)

vibe coding is just the newest member of this family —
and the one that needs the most engineering scaffolding around it.

---

## vibe coding: the honeymoon

- natural-language prompts produce working code in seconds
- demos feel like magic; first iteration ships fast
- agents chain tools and "just figure it out"

so far, so good.

---

## then the prototype tries to scale

- prompt chains are **fragile** — small wording shifts break behavior
- outputs are **unreviewable** — diffs hide intent, not just code
- there is **no contract** — what the system *should* do is implicit
- regressions are **invisible** — no harness, no replay, no audit trail

---

## what production actually demands

| concern         | prompt-only       | everything-as-code      |
| --------------- | ----------------- | ----------------------- |
| reviewability   | "trust the model" | versioned artifacts     |
| reproducibility | run again, pray   | deterministic replay    |
| guardrails      | system prompts    | schemas + ci validation |
| change history  | chat log          | git history             |

the gap is not intelligence. it is **engineering discipline**.

---

## history rhymes: the last code explosion

- **punch cards → digital storage** unlocked an order-of-magnitude jump in code volume
- the response was not "write more code faster" —
  it was the birth of **software engineering**: structured programming, reviews, testing, version control
- **vibe coding → ai-generated everything** is the same moment, one cycle later
- the response, again, has to be engineering — not just better prompts

---

<!-- _class: invert -->

## 2. spec-driven development + openspec

the first half of the engineering response to the eac trend.

---

## sdd in one slide

- write the **spec first** — it is the source of truth
- generate validation, tests, and ci gates from the spec
- code, prompts, and agents serve the spec, not the other way around

the spec is the contract. everything else is an implementation detail.

---

## where openspec fits

- **openspec (fission.ai)** turns specs into versioned, executable schemas
- changes are proposed, reviewed, and archived like code
- each change ships with `proposal`, `design`, `specs`, and `tasks`
- the cli validates structure, dependencies, and apply-readiness

sdd answers *what*; harness engineering (next) answers *how the agent gets there*.

---

<!-- _class: tight -->

## why openspec to get started

| dimension      | openspec                  | spec kit (github)    | kiro (aws)        |
| -------------- | ------------------------- | -------------------- | ----------------- |
| install        | `npm i -g @fission-ai/openspec` | `uv tool install specify-cli` | install the ide |
| prereqs        | node 20+                  | python 3.11+, uv     | kiro + claude     |
| workflow       | fluid, edit any artifact  | 7 rigid phases       | ide-driven        |
| brownfield     | yes — designed for it     | greenfield-leaning   | greenfield-leaning |
| editor / agent | 25+ tools                 | 30+ tools            | kiro + claude only |

**two commands and a markdown folder** — lowest friction to *try sdd today*.

---

## the openspec change lifecycle

three copilot slash commands wrap the workflow end to end:

1. `/ospx:ff <name>` — fast-forward scaffold: `proposal.md`, `design.md`, `specs/**/*.md`, `tasks.md` in one shot
2. `/ospx:apply` — implement against the spec, checking off tasks as you go
3. `/ospx:archive` — move the completed change into `openspec/changes/archive/`

every artifact is plain markdown — humans and agents read the same source.

---

<!-- _class: invert -->

## 3. a minimal openspec example

this very deck is an openspec change: `draft-sessionize-marp-deck/`.

---

## the proposal — why & what changes

```markdown
## Why
The Sessionize talk "Beyond the Vibe" needs a presentation-ready
slide deck that follows delaware brand guidelines. The existing
slide-deck.md is a thin outline and does not reflect delaware
brand voice, color palette, or the four session takeaways.

## What Changes
- Add a delaware-branded Marp theme at docs/marp/themes/delaware.css
- Rewrite docs/marp/slide-deck.md covering all four takeaways
- Add npm scripts to export HTML, PDF, and PPTX
- Add docs/marp/README.md documenting preview and export
```

→ `openspec/changes/draft-sessionize-marp-deck/proposal.md`

---

## the spec — a scenario that ci enforces

```markdown
### Requirement: Multi-format export scripts
The repository SHALL provide npm scripts that export the deck
to every output format supported by @marp-team/marp-cli:
HTML, PDF, and PPTX. Outputs SHALL be written under docs/marp/dist/.

#### Scenario: Aggregate export produces all formats
- WHEN a developer runs `npm run marp:all`
- THEN docs/marp/dist/ contains slide-deck.html,
       slide-deck.pdf, and slide-deck.pptx
```

a fail in this scenario is a fail in ci — not a surprise on stage.

---

## the tasks — checkable, traceable

```markdown
## 3. Export tooling
- [x] 3.1 Add @marp-team/marp-cli to devDependencies
- [x] 3.2 Add npm scripts: marp:html, marp:pdf, marp:pptx,
         and aggregate marp:all
- [x] 3.3 Add docs/marp/dist/ to .gitignore

## 5. Verification
- [x] 5.1 Run `npm run marp:all` and confirm dist/ has all three
- [x] 5.2 Visually confirm brand compliance in the HTML export
- [x] 5.3 Run `openspec validate draft-sessionize-marp-deck`
```

proposal → spec → tasks → archive. the same loop every change follows.

---

<!-- _class: invert -->

## 4. harness engineering

sdd defines the contract. the harness makes the agent honor it.

**sdd builds the *right* artifact. harness engineering builds the artifact *right*.**

---

## from prompts → context → harness

- **2022 — prompt engineering**: small context windows (~4k tokens); clever wording was the only lever
- **2023–2025 — context engineering**: tool calling, mcp, rag — feed the model what it needs, when it needs it
- **early 2026 — harness engineering**: manage the *execution environment* and *orchestration loop*, not just the context

harness engineering steps **one layer above** context engineering.

---

## why context alone hit a wall

- long-running tasks (think: "clone this site in 12 hours") drown in their own history
- agents self-summarize to free space — and quietly lose detail
- result: half-finished features, hallucinated "fixes", silent drift
- bigger context windows did not solve it; they only delayed the failure mode

---

## what a harness actually does

- breaks a large goal into a **structured plan** (e.g., a json-mapped requirements doc)
- loops the agent through tasks **one at a time**
- gives each step a **fresh, clean context** and prompt — no accumulated cruft
- enforces rules, retries, and exit conditions around every iteration

the agent stays small. the harness keeps the goal.

---

## how the three layers fit together

<!-- source of truth: diagrams/three-layers.svg -->

![h:340 three nested layers: harness wraps context wraps prompt](diagrams/three-layers.svg)

openspec is a harness for *behavior*: specs + tasks + validate + archive.

---

## harness + sdd, together

- a lightweight harness runs spec validation on every model output
- includes schema validation, deterministic replay, and audit logs
- ai is fast; the harness is the **slow, boring, correct** layer
- pairs with sdd: the spec tells the harness what "valid" means

open-source harnesses (ralph, anthropic demos) show how little code this actually takes.

---

## concrete: hooks the harness fires (1/2 — code health)

| hook              | what it catches                       | tools                          |
| ----------------- | ------------------------------------- | ------------------------------ |
| **format / lint** | broken syntax, style drift            | prettier, eslint, ruff, gofmt  |
| **type check**    | bad signatures, wrong shapes          | tsc, mypy, pyright             |
| **unit tests**    | regressions on the touched module     | jest, pytest, go test          |
| **build / smoke** | the change compiles and boots         | npm build, docker build        |

a red hook = the loop iterates with the failure as feedback, not a merge.

---

## concrete: hooks (2/2 — contract & artifacts)

| hook                  | what it catches                       | tools                    |
| --------------------- | ------------------------------------- | ------------------------ |
| **spec validation**   | output violates the openspec schema   | openspec validate, ajv   |
| **policy / security** | secrets, unsafe deps, license issues  | gitleaks, semgrep, opa   |
| **diagrams as code**  | broken mermaid / plantuml sources     | mermaid-cli, plantuml    |
| **marp all formats**  | deck breaks in html, pdf, or pptx     | `npm run marp:all`       |

every "as code" artifact gets a hook — the deck is no exception.

---

## hooks in practice: github actions on every pr

- on every pr, github actions runs unit tests *and* deploys to a preview slot
- only then do i approve — ai-drafted or not

```yaml
on: pull_request
jobs:
  test-and-preview:
    steps:
      - run: npm ci && npm test
      - run: npm run build
      - uses: azure/webapps-deploy@v3   # deploy to a per-pr slot
```

automated checks gate the merge; the deployed preview gates *me*.

---

## concrete: adversarial ai quality gates

hooks catch *mechanical* failures. ai gates catch *judgment* ones.

- **critic** — second model reviews the diff against the spec
- **red-team** — probes edge cases and prompt injection
- **rubric grader** — scores clarity, completeness, requirement traceability
- **diff explainer** — must justify the change; vague → fail
- **layout cop** — renders this very deck and fails the build if any slide overflows its frame and hides text at the bottom

run in parallel with hooks. all gates green → advance.

---

## the agent loop, end to end

<!-- source of truth: diagrams/agent-loop.mmd (mermaid) and diagrams/agent-loop.svg (rendered) -->

![h:410 agent loop diagram](diagrams/agent-loop.svg)

---

## getting started: github copilot as a harness lab

a low-friction way to *practice* harness engineering without building one.

- **agent mode + tools** — copilot already runs the loop: edits, terminal, tasks
- **cheap model to iterate with** — **gpt-5-mini** is fast and **free for paid copilot users until ~mid-2026**
- **`.github/copilot-instructions.md`** — your repo-level system prompt
- **`AGENTS.md`, `.instructions.md`, prompt files** — scoped, versioned rules

this deck and its openspec change were built in exactly this setup.

---

<!-- _class: tight -->

## copilot's hook gap — and the workaround

copilot enforces **online hooks only** (github actions) — no built-in local pre-commit gate. close it with **three layers** so every code path hits the same check:

```json
// package.json — gate the build chain itself
"marp:smoke": "npm run marp:html && node scripts/check-overflow.js docs/marp/dist/slide-deck.html",
"marp:all":   "npm run marp:smoke && npm run marp:pdf && npm run marp:pptx",
"simple-git-hooks": { "pre-commit": "node scripts/pre-commit-marp.js" }
```

```json
// .vscode/tasks.json — copilot (and Ctrl+Shift+B) calls this between edits
{ "label": "Marp smoke", "type": "shell", "command": "npm run marp:smoke" }
```

editor task → gated `marp:all` → `simple-git-hooks` pre-commit → ci. one check, four chokepoints.

---

<!-- _class: invert -->

## 5. building marp slides from markdown

---

## why marp for talks like this one

- slides as **plain markdown** — diffable, reviewable, ci-friendly
- themes are **css** — the brand lives in one file
- one source, **multiple outputs** — html, pdf, pptx
- fits the eac story: even the deck is code

---

## the loop in three commands

```bash
# install (one time)
npm install

# live preview in vs code
# install the "marp for vs code" extension

# export every supported format
npm run marp:all
```

outputs land in `docs/marp/dist/` — html, pdf, and pptx.

---

## the deck file in 4 lines of front matter

```yaml
---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---
```

then write markdown. separate slides with `---`. that is the whole api.

---

## fast iteration habits

- one idea per slide; lowercase headlines
- code fences over screenshots — they survive theme changes
- commit the deck; let ci render the artifacts
- treat slides like any other reviewable artifact

---

<!-- _class: hero -->

## the takeaway

ai writes the lines. **eac keeps the architecture standing.**
**specs** say *what*, **harnesses** enforce *how*, **markdown** is the
shared substrate — even the slides ship through the same loop.

---

## references — screenshot this slide

- openspec (fission.ai): https://github.com/Fission-AI/OpenSpec
- github spec kit: https://github.com/github/spec-kit
- aws kiro: https://kiro.dev
- marp: https://marp.app  ·  marp cli: https://github.com/marp-team/marp-cli
- github copilot customization: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions
- simple-git-hooks: https://github.com/toplenboren/simple-git-hooks
- wcag 2.1 contrast minimum: https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum

---

<!-- _class: hero -->

## questions?

ask live via slido — scan the qr code:

![h:360 slido qr code for audience questions](assets/slido-qr.png)

**thank you — we commit. we deliver.**
