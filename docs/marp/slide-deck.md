---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---

<!-- _class: hero -->
<!-- notes: Opening. Welcome, set tone. ~22-minute talk — brisk pace, one idea per slide. -->
![bg fit](title.png)

# Beyond The Vibe

### Architecting the Everything-as-Code (EaC) Future

Singgih Cahyono

---

## Who am I

**Singgih Cahyono**

- **Information Excellence Consultant** at **delaware**
- **Innovation Team** at **EIB**
- **OpenText** and **European Sovereign AI** integration
- **Decades** of software engineering experience
- **AI-assisted** development, recently

<!-- notes: 30-sec intro. IE consultant on the EIB innovation team. Long engineering background; AI-assisted lately. Contact: Singgih.Cahyono@delaware.pro -->

---

## A short story

A developer **vibe-codes a new feature** on a Friday afternoon.

- **Monday** — it's merged and **live in production**
- **Tuesday** — it **breaks under real load**: no tests, no spec
- the only "documentation" is a **chat history** no one can re-open

This **keeps happening**. Today: **why — and what to do instead.**

<!-- notes: Relatable scene. Fast feature, no safety net. This sets up the whole talk. -->

---

## Who this talk is for

- you love **vibe coding**, but production team refuses to put it live
- you need to ship AI features, but struggle with **QA and documentation**
- **no CS degree required** — we define every term as we go
- you want AI **speed** *and* production-grade **reliability**

<!-- notes: Audience: vibe coders facing QA/production barriers. No jargon assumed. -->

---

## A plain-language glossary

- **vibe coding** — describe what you want; the AI writes the code
- **software engineering** — the habits that keep code working as it grows: reviews, tests, version control, specs
- **everything-as-code (EaC)** — write *everything* about a system as plain text you can review and version
- **spec** — a written description of what the system *should* do, before you build it

Keep these **four words** in your pocket.

<!-- notes: Four terms. Everything builds on them. -->

---

## 2026 — two pressures

Every team is pulled by **two forces** at once:

- **Ship faster** — AI now writes **most of the code**
- **A decent hand-over to the production team** — someone has to **run it, debug it, own it**

The real question: **does the answer fit the challenge?**

→ we need to **do the right thing**, *and* **do the thing right**.

<!-- notes: Central tension. Speed vs hand-over. This frames the entire talk: right thing + thing right. -->

---

## Chapters

| # | chapter                                  | what it covers                                  |
| - | ---------------------------------------- | ----------------------------------------------- |
| 1 | the honeymoon and the hangover           | vibe coding, why it breaks, the EaC trend       |
| 2 | spec-as-code with OpenSpec               | writing down *what*, so AI can't drift          |
| 3 | a minimal OpenSpec example               | a spec, a scenario, a CI-enforced contract      |
| 4 | quality-as-code (harness engineering)    | the safety net around every AI change           |
| 5 | building this deck from markdown         | even slides ship through the same loop          |

---

<!-- _class: invert -->

## 1. The honeymoon and the hangover

> show of hands: who has shipped something they **couldn't fully explain** a week later?

<!-- notes: Quick audience moment. Almost every hand goes up. -->

---

## Everything-as-code (EaC), the trend

- everything that shapes the system — **prompts, agents, evals, infra** — is now **code, schema, or spec** in the repo
- EaC **names the shift** in where the industry is headed
- it does **not**, by itself, tell you **how to engineer** it

<!-- notes: EaC = a trend, not a method. The "how" comes next. -->

---

## The EaC family — build & run

| artifact          | "as code" form                | tooling                      |
| ----------------- | ----------------------------- | ---------------------------- |
| software          | source files (now AI-drafted) | git, CI, code review         |
| infrastructure    | iac templates                 | terraform, bicep, pulumi     |
| configuration     | declarative configs           | kubernetes yaml, helm        |
| pipelines         | workflow files                | GitHub Actions, azure devops |
| policy / security | policy as code                | opa, sentinel                |

the **runtime** side: **what gets deployed** and **how it runs**.

<!-- notes: The build-and-run half. All already "as code." -->

---

## The EaC family — knowledge & behavior

| artifact          | "as code" form           | tooling                    |
| ----------------- | ------------------------ | -------------------------- |
| documentation     | markdown                 | mkdocs, docusaurus         |
| diagrams          | text diagrams            | mermaid, plantuml, d2      |
| presentations     | slide markdown           | **MARP** (this deck)       |
| specs & behavior  | structured specs         | **OpenSpec**, json schema  |
| prompts & agents  | prompt / agent files     | prompt repos, agent yamls  |

the **thinking** side — if it shapes the system, it has an **"as code" form**.

<!-- notes: The knowledge half — even this deck. -->

---

## What every "as code" artifact shares

- **plain text** — diffable, reviewable, greppable
- **version-controlled** — git is the system of record
- **machine-validatable** — linters, schemas, CI gates
- **declarative-leaning** — describe the *what*, let tools handle the *how*
- **composable** — one source feeds many outputs

Vibe coding is the **newest member** of this family — and the one that needs the **most scaffolding**.

<!-- notes: Common traits. Vibe code belongs here; it just needs engineering around it. -->

---

## Vibe coding: the honeymoon

- natural-language prompts → **working code in seconds**
- demos feel like **magic**; the first iteration **ships fast**
- agents chain tools and **"just figure it out"**

so far, so good.

<!-- notes: The genuinely good part. Real speed, real wins. -->

---

## Then the prototype tries to scale

- prompt chains are **fragile** — small wording shifts break behavior
- outputs are **unreviewable** — diffs hide intent, not just code
- there is **no contract** — what it *should* do is implicit
- regressions are **invisible** — no harness, no replay, no audit trail

<!-- notes: Where it breaks. Fragile, opaque, no contract, silent regressions. -->

---

## What production actually demands

| concern         | prompt-only       | everything-as-code      |
| --------------- | ----------------- | ----------------------- |
| reviewability   | "trust the model" | versioned artifacts     |
| reproducibility | run again, pray   | deterministic replay    |
| guardrails      | system prompts    | schemas + CI validation |
| change history  | chat log          | git history             |

the gap is not intelligence. it is **engineering discipline**.

<!-- notes: Production needs review, replay, guardrails, history. The gap is discipline. -->

---

## History rhymes: the last code explosion

- **punch cards → digital storage** → an **order-of-magnitude** jump in code
- the response was **not** "write more code faster"
- it was the birth of **software engineering** — structured programming, reviews, testing, version control
- **vibe coding → AI-generated everything** is the **same moment**, one cycle later

<!-- notes: History rhymes. The fix was discipline, not speed. -->

---

## A story from 1968

- NATO gathered Europe's best programmers: *why does every big software project fail?*
- the phrase they coined that week: **"software engineering"**
- not a tool, not a language — a **discipline**
- because the old way, *"just write more code,"* had **run out of road**

We're having the **same meeting in 2026**. The deliverable: **everything-as-code**.

<!-- notes: 1968 NATO. Coined the term. 2026 = our turn to define the discipline. -->

---

## The two halves of the response

If EaC is the *trend*, two practices are the *engineering*:

- **spec-as-code** — say *what* the system must do, in a file the AI also reads
- **quality-as-code** — automated checks that catch slips before humans do

Think of them as **the brief** and **the safety net**. Both written down. Both in git.

<!-- notes: Two halves. Spec = the brief (do the right thing). Quality = the safety net (do the thing right). -->

---

<!-- _class: invert -->

## 2. Spec-as-code with OpenSpec

> if you can't write down what **"done"** means, how will the AI know **when to stop**?

the **first half** of the engineering response.

<!-- notes: Chapter 2. The "right thing" half. -->

---

## Spec-driven development, in one slide

- write the **spec first** — a plain-text file that says what the system should do
- generate **validation, tests, and CI gates** *from* that spec
- code, prompts, and agents **serve the spec**, not the other way around

Like a **recipe before you cook**. The spec is the **contract**; the AI is just an implementation detail.

<!-- notes: Spec first. Everything — including the AI — implements it. -->

---

## The architect / contractor analogy

- you wouldn't hire a contractor and say *"vibe me a house"*
- you'd give them **blueprints** — a spec — and **inspect the work against them**
- vibe coding = a brilliant, fast contractor with **no blueprint**
- spec-as-code = just… **giving the AI the blueprint**

<!-- notes: Blueprint analogy. Spec = blueprint you inspect against. -->

---

## Where OpenSpec fits

- **OpenSpec (Fission.AI)** turns specs into **versioned, executable schemas**
- changes are **proposed, reviewed, and archived** like code
- each change ships **`proposal`, `design`, `specs`, `tasks`**
- the CLI **validates** structure, dependencies, and apply-readiness

SDD answers *what*; the **harness** (next) answers *how the agent gets there*.

<!-- notes: OpenSpec = specs as versioned, reviewable artifacts. -->

---

<!-- _class: tight -->

## Why OpenSpec to get started

| dimension      | OpenSpec                  | spec kit (GitHub)    | plan mode (built-in)   |
| -------------- | ------------------------- | -------------------- | ---------------------- |
| handover docs  | proposal, design, specs, tasks | more elaborate | not possible      |
| workflow       | simple 2 phases  | 7 rigid phases       | simplest: plan → approve |
| install        | `npm i -g @fission-ai/openspec` | `uv tool install specify-cli` | already in Claude Code, etc. |
| prereqs        | Node 20+                  | Python 3.11+, uv     | a supported agent      |

<!-- notes: OpenSpec is the easiest on-ramp. Lowest friction, brownfield-friendly. -->

---

## The OpenSpec change lifecycle

Three Copilot slash commands wrap the workflow end to end:

1. `/ospx:ff <name>` — **scaffold** `proposal.md`, `design.md`, `specs/**`, `tasks.md`
2. `/ospx:apply` — **implement** against the spec, checking off tasks
3. `/ospx:archive` — **move** the completed change into the archive

Every artifact is **plain markdown** — humans and agents read the **same source**.

<!-- notes: Three commands: scaffold → apply → archive. Same source for people and AI. -->

---

<!-- _class: invert -->

## 3. A minimal OpenSpec example

this very deck is an OpenSpec change: `draft-sessionize-marp-deck/`.

<!-- notes: Chapter 3. Make it concrete — the deck itself is the example. -->

---

## The proposal — why & what changes

```markdown
## Why
The Sessionize talk "Beyond the Vibe" needs a presentation-ready
slide deck that follows delaware brand guidelines. The existing
slide-deck.md is a thin outline and does not reflect delaware
brand voice, color palette, or the four session takeaways.

## What Changes
- Add a delaware-branded MARP theme at docs/marp/themes/delaware.css
- Rewrite docs/marp/slide-deck.md covering all four takeaways
- Add npm scripts to export HTML, PDF, and PPTX
- Add docs/marp/README.md documenting preview and export
```

→ `openspec/changes/draft-sessionize-marp-deck/proposal.md`

<!-- notes: The proposal states why + what changes — in plain markdown. -->

---

## The spec — a scenario that CI enforces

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

a fail in this scenario is a **fail in CI** — not a surprise on stage.

<!-- notes: The spec is an enforceable scenario. CI checks it, not vibes. -->

---

## The tasks — checkable, traceable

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

proposal → spec → tasks → archive. the **same loop** every change follows.

<!-- notes: Tasks are checkable and traceable. Same loop every time. -->

---

<!-- _class: invert -->

## 4. Quality-as-code (harness engineering)

> if the AI writes the code, **who reviews the AI**?

**spec-as-code builds the *right* thing. quality-as-code builds the thing *right*.**

<!-- notes: Chapter 4. The "thing right" half — the automated safety net. -->

---

## The trapeze analogy

- a trapeze artist flies because the **safety net** exists
- remove the net → the artist **stops attempting** the risky move

The net is the **harness**: automated checks, tests, and validation that make **risk-taking possible**.

AI coding without a harness is the **same trick — with no net**.

<!-- notes: Net = harness. No net, no bold moves. -->

---

## The evolution: prompt → context → harness

- **2022 — prompt engineering** — tiny context (~4k tokens); **wording** was the lever
- **2023–25 — context engineering** — tool calling, MCP, RAG: feed the model **what it needs**
- **2026 — harness engineering** — manage the **execution loop**, not just the context

<!-- notes: Three eras, one slide. Now we engineer the loop itself. -->

---

## Why context alone hit a wall

- long-running tasks **drown in their own history**
- agents **self-summarize** to free space — and **quietly lose detail**
- result: **half-finished features**, **hallucinated fixes**, **silent drift**
- bigger context windows didn't solve it — they only **delayed** the failure

<!-- notes: Context fills, detail lost, drift sets in. Bigger windows ≠ a fix. -->

---

## What a harness actually does

- **breaks** a large goal into a **structured plan**
- **loops** the agent through tasks **one at a time**
- **gives** each step a **fresh, clean context** — no accumulated cruft
- **enforces** rules, retries, and exit conditions around every iteration

The agent stays **small**. The harness **keeps the goal**.

<!-- notes: Plan → loop → fresh context → enforce. Agent small, harness holds the goal. -->

---

## How the three layers fit together

<!-- source of truth: diagrams/three-layers.svg -->

![h:340 three nested layers: harness wraps context wraps prompt](diagrams/three-layers.svg)

OpenSpec is a harness for *behavior*: **specs + tasks + validate + archive**.

<!-- notes: Harness wraps context wraps prompt. OpenSpec = behavior harness. -->

---

## Harness + SDD, together

- a lightweight harness runs **spec validation** on every model output
- adds **schema validation, deterministic replay, audit logs**
- AI is fast; the harness is the **slow, boring, correct** layer
- the spec tells the harness what **"valid"** means

Open-source harnesses (Ralph, Anthropic demos) show how **little code** this takes.

<!-- notes: Harness + spec pair up. AI fast, harness correct. -->

---

## Concrete: hooks (1/2 — code health)

| hook              | what it catches                       | tools                          |
| ----------------- | ------------------------------------- | ------------------------------ |
| **format / lint** | broken syntax, style drift            | prettier, eslint, ruff, gofmt  |
| **type check**    | bad signatures, wrong shapes          | tsc, mypy, pyright             |
| **unit tests**    | regressions on the touched module     | jest, pytest, go test          |
| **build / smoke** | the change compiles and boots         | npm build, docker build        |

a **red hook** = the loop iterates with the failure as **feedback**, not a merge.

<!-- notes: Mechanical health checks. Red = feedback, not merge. -->

---

## Concrete: hooks (2/2 — contract & artifacts)

| hook                  | what it catches                       | tools                    |
| --------------------- | ------------------------------------- | ------------------------ |
| **spec validation**   | output violates the OpenSpec schema   | openspec validate, ajv   |
| **policy / security** | secrets, unsafe deps, license issues  | gitleaks, semgrep, opa   |
| **diagrams as code**  | broken mermaid / plantuml sources     | mermaid-cli, plantuml    |
| **MARP all formats**  | deck breaks in HTML, PDF, or PPTX     | `npm run marp:all`       |

every "as code" artifact gets a hook — **the deck is no exception**.

<!-- notes: Contract + artifact checks. Even slides get a hook. -->

---

## Hooks in practice: GitHub Actions on every PR

- on every PR, GitHub Actions runs **unit tests** *and* deploys to a **preview slot**
- only then do I **approve** — AI-drafted or not

```yaml
on: pull_request
jobs:
  test-and-preview:
    steps:
      - run: npm ci && npm test
      - run: npm run build
      - uses: azure/webapps-deploy@v3   # deploy to a per-pr slot
```

automated checks gate the **merge**; the deployed preview gates **me**.

<!-- notes: CI gates the merge; the live preview gates the human. -->

---

## Concrete: adversarial AI quality gates

hooks catch *mechanical* failures. AI gates catch *judgment* ones.

- **critic** — second model reviews the diff against the spec
- **red-team** — probes edge cases and prompt injection
- **rubric grader** — scores clarity, completeness, traceability
- **diff explainer** — must justify the change; vague → **fail**
- **layout cop** — renders this deck and **fails the build** if a slide overflows

run in parallel with hooks. **all gates green → advance.**

<!-- notes: AI gates for judgment. Run alongside mechanical hooks. -->

---

## The agent loop, end to end

<!-- source of truth: diagrams/agent-loop.mmd (mermaid) and diagrams/agent-loop.svg (rendered) -->

![h:410 agent loop diagram](diagrams/agent-loop.svg)

<!-- notes: Walk the loop: plan → step → check → iterate → exit. -->

---

## Getting started: GitHub Copilot as a harness lab

a low-friction way to *practice* harness engineering without building one.

- **agent mode + tools** — Copilot already runs the loop: edits, terminal, tasks
- **`.github/copilot-instructions.md`** — your **repo-level system prompt**
- **`AGENTS.md`, `.instructions.md`, prompt files** — **scoped, versioned** rules

this deck and its OpenSpec change were built in **exactly this setup**.

<!-- notes: Copilot agent mode = a ready-made harness lab. Versioned instruction files. -->

---

<!-- _class: tight -->

## Copilot's hook gap — and the workaround

Copilot enforces **online hooks only** (GitHub Actions) — no built-in **local pre-commit** gate. Close it with **three layers** so every code path hits the same check:

```json
// package.json — gate the build chain itself
"marp:smoke": "npm run marp:html && node scripts/check-overflow.js docs/marp/dist/slide-deck.html",
"marp:all":   "npm run marp:smoke && npm run marp:pdf && npm run marp:pptx",
"simple-git-hooks": { "pre-commit": "node scripts/pre-commit-marp.js" }
```

```json
// .vscode/tasks.json — copilot (and Ctrl+Shift+B) calls this between edits
{ "label": "MARP smoke", "type": "shell", "command": "npm run marp:smoke" }
```

editor task → gated `marp:all` → `simple-git-hooks` pre-commit → CI. **one check, four chokepoints.**

<!-- notes: Copilot lacks local hooks. Layer editor task + gated build + pre-commit + CI. -->

---

<!-- _class: invert -->

## 5. Building MARP slides from markdown

<!-- notes: Chapter 5. Even the deck ships through the same loop. -->

---

## Why MARP for talks like this one

- slides as **plain markdown** — diffable, reviewable, CI-friendly
- themes are **CSS** — the brand lives in **one file**
- one source, **multiple outputs** — HTML, PDF, PPTX
- fits the EaC story: even the **deck is code**

<!-- notes: MARP = slides as code. Closes the loop on the whole talk. -->

---

## The loop in three commands

```bash
# install (one time)
npm install

# live preview in VS Code
# install the "MARP for VS Code" extension

# export every supported format
npm run marp:all
```

outputs land in `docs/marp/dist/` — **HTML, PDF, and PPTX**.

<!-- notes: Install, preview, export. Three steps. -->

---

## The deck file in 4 lines of front matter

```yaml
---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---
```

then write markdown. separate slides with `---`. **that is the whole API.**

<!-- notes: Four lines of front matter, then markdown. That's it. -->

---

## Fast iteration habits

- **one idea per slide**
- **code fences over screenshots** — they survive theme changes
- **commit the deck**; let CI render the artifacts
- treat slides like any other **reviewable artifact**

<!-- notes: Habits: one idea/slide, code not screenshots, commit, review. -->

---

## The takeaway

- AI writes the lines. **Everything-as-code keeps the architecture standing.**
- **spec-as-code** says *what*. **quality-as-code** enforces *how*.
- **markdown** is the shared substrate — even these slides ship the same loop.

Start with **one spec file**. Add **one automated check**. That's the on-ramp.

<!-- notes: Recap. Right thing + thing right. Start small. -->

---

## One last provoking question

> a year from now, when an AI writes **90% of your code** —
> will the other **10%** be the part that **thinks**, or the part that **cleans up**?

everything-as-code is how you **stay in the first group**.

<!-- notes: Leave them with the question. Then move to Q&A. -->

---

<!-- _class: tight -->

## References — screenshot this slide

 OpenSpec (Fission.AI): https://github.com/Fission-AI/OpenSpec
 GitHub spec kit: https://github.com/github/spec-kit
 Ralph (Anthropic demos): https://www.anthropic.com/demos
 Claude Code plan mode: https://docs.claude.com/en/docs/claude-code/common-workflows
 MARP: https://marp.app
 GitHub Copilot customization: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions
 simple-git-hooks: https://github.com/toplenboren/simple-git-hooks

<!-- notes: Tell the room to snap a photo — don't read these aloud. -->

---

## Learn more

- delaware Information Excellence: https://delaware.pro/excellence
- OpenSpec repo & quickstart
- MARP: export options (HTML / PDF / PPTX)

<!-- notes: Links, follow-ups, contact. Offer to share the deck and the OpenSpec change. -->

---

<!-- _class: hero -->
<!-- notes: Closing. Thank the audience. Open the floor for questions. -->
![bg fit](questions.png)
