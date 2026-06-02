---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---

<!-- _class: hero -->

# beyond the vibe

## from "it works on my prompt" to everything-as-code

a session for anyone shipping AI-assisted software — even if you've never called yourself an engineer

**Singgih Cahyono** — AI Expert, delaware Information Excellence team

---

<!-- _class: hero -->

## one question before we start

> the last thing you built with AI — would you bet your salary it still works on monday?

hold that feeling. that gap between *it ran once* and *i'd stake money on it* —
that is the entire talk.

---

<!-- _class: hero -->

## a true short story

a founder ships a vibe-coded saas in a weekend. monday: paying customers.
tuesday: the app is under attack, the database is leaking, the bill is exploding —
and the only "spec" is a chat history he can't even re-open.

this really happened. it keeps happening. **today we look at why — and what to do instead.**

---

## about the author

**Singgih Cahyono** — AI Expert, delaware Information Excellence team

Singgih is an engineer focused on AI‑supported software architecture, automation, and Everything‑as‑Code. He applies Spec‑Driven Development, Infrastructure‑as‑Code, and workflow automation to deliver reliable, traceable, enterprise‑ready AI systems. Contact: Singgih.Cahyono@delaware.pro

---

## who this talk is for

- you've prompted an AI to write code and felt the magic
- you've also felt the moment it stops being magic
- you may have **never** taken a software engineering class — that's fine
- you want to keep the speed, *and* sleep at night

no CS degree required. we'll define every term as we go.

---

## first, a plain-language glossary

- **vibe coding** — describing what you want in natural language and letting an AI write the code
- **software engineering** — the boring-but-priceless habits that keep code working as it grows: reviews, tests, version control, specs
- **everything-as-code (EaC)** — writing *everything* about a system (not just code) as plain text files you can review and version
- **spec** — a written description of what the system *should* do, before you build it

keep these four words in your pocket. the rest builds on them.

---

## what you'll take away

1. why prompt-only workflows feel great — then quietly fall apart
2. **everything-as-code (EaC)** — the trend, in plain english
3. **spec-as-code** with OpenSpec — writing down *what* the system should do, so the AI (and you) can't drift
4. **quality-as-code** (a.k.a. harness engineering) — the safety net that catches the AI when it slips
5. a live example: this very deck, built and validated as code

---

## chapters

| # | chapter                                  | what it covers                                  |
| - | ---------------------------------------- | ----------------------------------------------- |
| 1 | the honeymoon and the hangover           | vibe coding, why it breaks, the EaC trend       |
| 2 | spec-as-code with OpenSpec               | writing down *what*, so AI can't drift          |
| 3 | a minimal OpenSpec example               | a spec, a scenario, a CI-enforced contract      |
| 4 | quality-as-code (harness engineering)    | the safety net around every AI change           |
| 5 | building this deck from markdown         | even slides ship through the same loop          |

---

<!-- _class: invert -->

## 1. the honeymoon and the hangover

> show of hands: who has shipped something they couldn't fully explain a week later?

---

## everything-as-code (EaC), the trend

> everything that shapes the system — prompts, agents, evals, infra —
> is now expressed as code, schema, or spec, and lives in the repo.

EaC is **a description of where the industry is headed**, not a methodology.
it names the shift; it does not, by itself, tell you how to engineer it.

---

## the EaC family — build & run

| artifact          | "as code" form                | tooling                      |
| ----------------- | ----------------------------- | ---------------------------- |
| software          | source files (now AI-drafted) | git, CI, code review         |
| infrastructure    | iac templates                 | terraform, bicep, pulumi     |
| configuration     | declarative configs           | kubernetes yaml, helm        |
| pipelines         | workflow files                | GitHub Actions, azure devops |
| policy / security | policy as code                | opa, sentinel                |

the "runtime" side: what gets deployed and how it runs.

---

## the EaC family — knowledge & behavior

| artifact          | "as code" form           | tooling                    |
| ----------------- | ------------------------ | -------------------------- |
| documentation     | markdown                 | mkdocs, docusaurus         |
| diagrams          | text diagrams            | mermaid, plantuml, d2      |
| presentations     | slide markdown           | **Marp** (this deck)       |
| specs & behavior  | structured specs         | **OpenSpec**, json schema  |
| prompts & agents  | prompt / agent files     | prompt repos, agent yamls  |

the "thinking" side — if it shapes the system, it has an "as code" form.

---

## what every "as code" artifact shares

- **plain text** — diffable, reviewable, greppable
- **version-controlled** — git is the system of record
- **machine-validatable** — linters, schemas, CI gates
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
| guardrails      | system prompts    | schemas + CI validation |
| change history  | chat log          | git history             |

the gap is not intelligence. it is **engineering discipline**.

---

## history rhymes: the last code explosion

- **punch cards → digital storage** unlocked an order-of-magnitude jump in code volume
- the response was not "write more code faster" —
  it was the birth of **software engineering**: structured programming, reviews, testing, version control
- **vibe coding → AI-generated everything** is the same moment, one cycle later
- the response, again, has to be engineering — not just better prompts

---

## a story from 1968

nato gathered the best programmers in europe and asked: *why does every big software project fail?*

the answer they coined that week was a brand-new phrase: **"software engineering."**
not a tool. not a language. a **discipline** — because the old way ("just write more code") had run out of road.

**we are having the exact same meeting in 2026. the deliverable is everything-as-code.**

---

## the two halves of the response

if EaC is the *trend*, two practices are the *engineering*:

-- **spec-as-code** — say *what* the system must do, in a file the AI also reads. (next chapter)
-- **quality-as-code** — wrap the AI loop in automated checks that catch slips before humans do. (chapter 4)

think of them as **the brief** and **the safety net**. both written down. both in git.

---

<!-- _class: invert -->

## 2. spec-as-code with OpenSpec

> if you can't write down what "done" means, how will the AI know when to stop?

the first half of the engineering response to EaC.

---

## spec-driven development, in one slide

- write the **spec first** — a plain-text file that says what the system should do
- generate validation, tests, and CI gates **from** that spec
- code, prompts, and agents serve the spec, not the other way around

think of it like a recipe before you cook. the spec is the contract.
everything else — including the AI — is just an implementation detail.

---

## the architect / contractor analogy

you wouldn't hire a contractor and say *"vibe me a house."*
you'd give them **blueprints** — a spec — and inspect the work against them.

vibe coding is hiring a brilliant, fast contractor with no blueprint.
**spec-as-code is just… giving the AI the blueprint.**

---

## where OpenSpec fits

- **OpenSpec (Fission.AI)** turns specs into versioned, executable schemas
- changes are proposed, reviewed, and archived like code
- each change ships with `proposal`, `design`, `specs`, and `tasks`
- the cli validates structure, dependencies, and apply-readiness

SDD answers *what*; harness engineering (next) answers *how the agent gets there*.

---

<!-- _class: tight -->

## why OpenSpec to get started

| dimension      | OpenSpec                  | spec kit (GitHub)    | plan mode (built-in)   |
| -------------- | ------------------------- | -------------------- | ---------------------- |
| install        | `npm i -g @fission-ai/openspec` | `uv tool install specify-cli` | already in Claude Code, etc. |
| prereqs        | Node 20+                  | Python 3.11+, uv     | a supported agent      |
| workflow       | fluid, edit any artifact  | 7 rigid phases       | in-chat plan → approve |
| brownfield     | yes — designed for it     | greenfield-leaning   | session-scoped         |
| editor / agent | 25+ tools                 | 30+ tools            | agent-specific         |

|
| **note:** plan mode specs are not versionable — use OpenSpec change proposals (`proposal.md`/`specs/` under `openspec/changes/`) when you need a versioned, reviewable artifact.

**two commands and a markdown folder** — lowest friction to *try SDD today*.

---

## the OpenSpec change lifecycle

three copilot slash commands wrap the workflow end to end:

1. `/ospx:ff <name>` — fast-forward scaffold: `proposal.md`, `design.md`, `specs/**/*.md`, `tasks.md` in one shot
2. `/ospx:apply` — implement against the spec, checking off tasks as you go
3. `/ospx:archive` — move the completed change into `openspec/changes/archive/`

every artifact is plain markdown — humans and agents read the same source.

---

<!-- _class: invert -->

## 3. a minimal openspec example

this very deck is an OpenSpec change: `draft-sessionize-marp-deck/`.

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

## the spec — a scenario that CI enforces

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

a fail in this scenario is a fail in CI — not a surprise on stage.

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

## 4. quality-as-code (harness engineering)

> if the AI writes the code, who reviews the AI?

the spec says *what* good looks like. **quality-as-code** is the automated safety net that
enforces it on every change. engineers also call this layer the **harness**.

**spec-as-code builds the *right* thing. quality-as-code builds the thing *right*.**

---

## a tiny story: the trapeze artist

the trapeze artist is breathtaking *because* there is a net.
remove the net and they don't fly higher — they stop flying at all.

ai coding without a quality harness is the same trick without the net.
one miss and the demo, the customer, or the company hits the floor.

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

OpenSpec is a harness for *behavior*: specs + tasks + validate + archive.

---

## harness + SDD, together

- a lightweight harness runs spec validation on every model output
- includes schema validation, deterministic replay, and audit logs
- AI is fast; the harness is the **slow, boring, correct** layer
- pairs with SDD: the spec tells the harness what "valid" means

open-source harnesses (Ralph, Anthropic demos) show how little code this actually takes.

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
| **spec validation**   | output violates the OpenSpec schema   | openspec validate, ajv   |
| **policy / security** | secrets, unsafe deps, license issues  | gitleaks, semgrep, opa   |
| **diagrams as code**  | broken mermaid / plantuml sources     | mermaid-cli, plantuml    |
| **Marp all formats**  | deck breaks in HTML, PDF, or PPTX     | `npm run marp:all`       |

every "as code" artifact gets a hook — the deck is no exception.

---

## hooks in practice: GitHub Actions on every PR

- on every PR, GitHub Actions runs unit tests *and* deploys to a preview slot
- only then do i approve — AI-drafted or not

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

hooks catch *mechanical* failures. AI gates catch *judgment* ones.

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

## getting started: GitHub Copilot as a harness lab

a low-friction way to *practice* harness engineering without building one.

- **agent mode + tools** — Copilot already runs the loop: edits, terminal, tasks
- **cheap model to iterate with** — **GPT-5-mini** is fast and **free for paid Copilot users until ~mid-2026**
- **`.github/copilot-instructions.md`** — your repo-level system prompt
- **`AGENTS.md`, `.instructions.md`, prompt files** — scoped, versioned rules

this deck and its openspec change were built in exactly this setup.

---

<!-- _class: tight -->

## copilot's hook gap — and the workaround

Copilot enforces **online hooks only** (GitHub Actions) — no built-in local pre-commit gate. close it with **three layers** so every code path hits the same check:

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

editor task → gated `marp:all` → `simple-git-hooks` pre-commit → CI. one check, four chokepoints.

---

<!-- _class: invert -->

## 5. building marp slides from markdown

---

## why Marp for talks like this one

- slides as **plain markdown** — diffable, reviewable, CI-friendly
- themes are **css** — the brand lives in one file
- one source, **multiple outputs** — html, pdf, pptx
- fits the EaC story: even the deck is code

---

## the loop in three commands

```bash
# install (one time)
npm install

# live preview in VS Code
# install the "Marp for VS Code" extension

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

- one idea per slide; lowercase headlines, except acronyms and proper names
- code fences over screenshots — they survive theme changes
- commit the deck; let CI render the artifacts
- treat slides like any other reviewable artifact

---

<!-- _class: hero -->

## the takeaway

ai writes the lines. **everything-as-code keeps the architecture standing.**
**spec-as-code** says *what*. **quality-as-code** enforces *how*. **markdown** is the shared substrate —
even these slides ship through the same loop.

start with one spec file. add one automated check. that's it. that's the on-ramp.

---

<!-- _class: hero -->

## one last provoking question

> a year from now, when an AI writes 90% of your code —
> will the other 10% be the part that thinks, or the part that cleans up?

everything-as-code is how you stay in the first group.

---

<!-- _class: tight -->

## references — screenshot this slide

<!-- _class: tight -->

 OpenSpec (Fission.AI): https://github.com/Fission-AI/OpenSpec
 GitHub spec kit: https://github.com/github/spec-kit
 Ralph (Anthropic demos): https://www.anthropic.com/demos
 Claude Code plan mode: https://docs.claude.com/en/docs/claude-code/common-workflows
 Marp: https://marp.app
 GitHub Copilot customization: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions
 simple-git-hooks: https://github.com/toplenboren/simple-git-hooks

---

<!-- _class: hero -->

## questions?

ask live via slido — scan the qr code:

![h:360 slido qr code for audience questions](assets/slido-qr.png)

**thank you — we commit. we deliver.**
