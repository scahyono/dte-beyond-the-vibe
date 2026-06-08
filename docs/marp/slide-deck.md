---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---

<!-- _class: hero -->
![bg fit](title.png)

# Beyond The Vibe

### Architecting the Everything-as-Code (EaC) Future

Singgih Cahyono

<!-- notes: Welcome, everyone. The title of this talk is "Beyond the Vibe", but the real spine of it is three short phrases: do the right thing, do the thing right, and use the right level of power. Hold those three in your head — everything today hangs off them. By "the right level of power" I mean the right model and the right effort level for the job in front of you, no more and no less. We'll get very concrete about what that means by the end. -->

---

## Who am I

**Singgih Cahyono**

- AI-assisted software engineering
- Spec-Driven Development
- Infrastructure-as-Code

<!-- notes: A quick word on who's talking. I'm an engineer focused on AI-assisted software engineering, automation, and Everything-as-Code. Day to day I apply Spec-Driven Development, Infrastructure-as-Code, and workflow automation to ship reliable, traceable, enterprise-ready AI systems. If you want to continue the conversation afterwards, I'm at Singgih.Cahyono@delaware.pro. -->

---

## A short story

A founder ships a vibe-coded SaaS in a weekend. Monday: paying customers.
Tuesday: the app is under attack; the database is leaking; the bill is exploding —
and the only "spec" is a chat history he can't even re-open.

This really happened. It keeps happening. **Today we look at why — and what to do instead.**

<!-- notes: Let me start with a story. A founder builds a SaaS over a weekend purely by prompting an AI — no engineering, just vibes. Monday morning he has paying customers. By Tuesday the app is under attack, the database is leaking, and the cloud bill is exploding. And the only record of what he built is a chat history he can't even re-open. This is not a cautionary fairy tale — it really happened, and it keeps happening. The whole talk is about why it happens, and what we do instead. -->

---

## 2026: two pressures nobody opted into

- code is **exploding**
- AI pricing keeps **shifting**

<!-- notes: Before we get to solutions, set the scene for 2026, because two things have changed underneath all of us. First, code is exploding — AI now drafts more code in a day than a team used to write in a month, and no human can review all of it by hand. Second, the ground keeps moving on cost: providers re-price models, retire the cheap ones, change rate limits, and quietly sunset "free" tiers. So we're being asked to ship more code than ever, on top of a pricing floor that won't stay still. Keep both pressures in mind — the answer has to deal with each of them. -->

---

## So here's the question

> When the AI writes most of the code,
> what is the job that's actually left for us?

<!-- notes: That sets up the question this entire talk exists to answer. When the AI is writing eighty, ninety percent of the code, what is the job that's left for the humans? It is not typing faster. I'm going to argue it's three things — and they map exactly onto the two pressures we just named. Let me show you the shape of the answer before we earn it. -->

---

## The answer, in three phrases

- **do the right thing** — a spec the AI can't drift from
- **do the thing right** — a harness that catches every slip
- **the right level of power** — the right model and effort for the job

<!-- notes: Here's the whole talk on one slide. Do the right thing means writing down what the system must do, as a spec, so the AI can't quietly drift. Do the thing right means wrapping every change in an automated safety net — a harness — that catches mistakes before a human ever sees them. And the right level of power means matching the model and the effort to the task: cheap and fast where it's mechanical, premium and careful where judgment matters. The first two answer the code explosion. The third answers the pricing pressure. We'll take them one at a time. -->

---

## Who this talk is for

- you've felt the magic of AI writing code
- you've felt the moment it stops being magic
- you may have **never** taken a CS class — fine
- you want the speed *and* a good night's sleep

<!-- notes: Quick check on who this is for. If you've prompted an AI to write code and felt that jolt of magic — this is for you. If you've also felt the exact moment it stops being magic and starts being a mess — definitely for you. You do not need a computer-science degree; I'll define every term as we go. The goal is simple: keep the speed, and still sleep at night. -->

---

## A plain-language glossary

- **vibe coding**
<!-- notes: describing what you want in natural language and letting an AI write the code -->
- **everything-as-code (EaC)**
<!-- notes: writing *everything* about a system — not just code — as plain text you can review and version -->
- **spec**
<!-- notes: a written description of what the system *should* do, before you build it -->
- **the right level of power**
<!-- notes: the model capability and reasoning effort you spend on a task — dialled up or down to fit the purpose -->

<!-- notes: Four words to keep in your pocket. Vibe coding: describing what you want in plain language and letting the AI write the code. Everything-as-code: writing everything about a system — not just the code, but the specs, the docs, the diagrams, even these slides — as plain text you can review and version. Spec: a written description of what the system should do, written before you build it. And the right level of power: the model capability and the reasoning effort you choose to spend, dialled up or down to fit the job. The rest of the talk builds on these four. -->

---

## Chapters

| # | chapter                        | the phrase it serves            |
| - | ------------------------------ | ------------------------------- |
| 1 | the honeymoon and the hangover | why vibe coding breaks at scale |
| 2 | spec-as-code with OpenSpec     | **do the right thing**          |
| 3 | quality-as-code (the harness)  | **do the thing right**          |
| 4 | the power dial                 | **the right level of power**    |
| 5 | building this deck from markdown | everything-as-code, in action |

<!-- notes: Here's the map. Chapter one: why the honeymoon ends and vibe coding breaks at scale. Chapter two is "do the right thing" — spec-as-code with OpenSpec. Chapter three is "do the thing right" — quality-as-code, the harness around every change. Chapter four is the new one: the power dial — choosing the right model and effort, which is how we answer the pricing pressure. And chapter five shows the whole philosophy in action, by building this very deck from markdown. Let's start. -->

---

<!-- _class: invert -->

## 1. The honeymoon and the hangover

> show of hands: who has shipped something they couldn't fully explain a week later?

<!-- notes: Chapter one. Quick show of hands — and be honest — who here has shipped something they could not fully explain a week later? Yeah. Most hands. That gap between shipping and understanding is the honeymoon ending. Let's look at why it ends, and why bigger context windows and fancier models don't save you from it. -->

---

## Everything-as-code, the trend

> everything that shapes the system — prompts, agents, evals, infra —
> is now expressed as code, schema, or spec, and lives in the repo.

EaC is **a description of where the industry is headed**, not a methodology.

<!-- notes: First, the backdrop trend: everything-as-code. Everything that shapes a system now has a plain-text form that lives in the repo — prompts, agents, evaluations, infrastructure, all of it. But be careful: everything-as-code is a description of where the industry is heading. It names the shift. It does not, by itself, tell you how to engineer it well. That "how" is the rest of the talk. -->

---

## The EaC family — build & run

| artifact          | "as code" form                | tooling                      |
| ----------------- | ----------------------------- | ---------------------------- |
| software          | source files (now AI-drafted) | git, CI, code review         |
| infrastructure    | iac templates                 | terraform, bicep, pulumi     |
| configuration     | declarative configs           | kubernetes yaml, helm        |
| pipelines         | workflow files                | GitHub Actions, azure devops |
| policy / security | policy as code                | opa, sentinel                |

<!-- notes: Here's the runtime side of the everything-as-code family — the stuff that actually gets deployed. Software is now AI-drafted source, but it still rides on git, CI, and code review. Infrastructure is templates. Configuration is declarative files. Pipelines are workflow files. Security is policy as code. The point: none of this is new tooling — it's the same disciplined plumbing we already trust, and AI-generated code has to flow through it like everything else. -->

---

## The EaC family — knowledge & behavior

| artifact          | "as code" form           | tooling                    |
| ----------------- | ------------------------ | -------------------------- |
| documentation     | markdown                 | mkdocs, docusaurus         |
| diagrams          | text diagrams            | mermaid, plantuml, d2      |
| presentations     | slide markdown           | **MARP** (this deck)       |
| specs & behavior  | structured specs         | **OpenSpec**, json schema  |
| prompts & agents  | prompt / agent files     | prompt repos, agent yamls  |

<!-- notes: And here's the thinking side — knowledge and behaviour. Docs are markdown. Diagrams are text. Presentations are slide markdown — that's MARP, which is literally what you're looking at. Specs and behaviour are structured files — that's OpenSpec, coming up. Prompts and agents are versioned files too. The rule of thumb: if it shapes the system, it has an "as code" form. Which means it can be reviewed, versioned, and validated — including this deck. -->

---

## What every "as code" artifact shares

- **plain text**
<!-- notes: diffable, reviewable, greppable -->
- **version-controlled**
<!-- notes: git is the system of record -->
- **machine-validatable**
<!-- notes: linters, schemas, CI gates -->
- **composable**
<!-- notes: one source feeds many outputs — docs, diagrams, slides, deployments -->

<!-- notes: Whatever the artifact, four properties show up every time. It's plain text — so it's diffable, reviewable, greppable. It's version-controlled — git is the single source of truth. It's machine-validatable — linters, schemas, and CI can check it automatically. And it's composable — one source can feed many outputs. Vibe coding is just the newest member of this family, and frankly the one that needs the most engineering scaffolding around it, because it's the least predictable. -->

---

## Vibe coding: the honeymoon

- prompts produce working code in **seconds**
- demos feel like **magic**
- agents chain tools and "just figure it out"

<!-- notes: Let's be fair to vibe coding, because the honeymoon is real. You type a sentence and working code appears in seconds. The first demo genuinely feels like magic. Agents chain tools together and seem to just figure things out. For a prototype, this is fantastic, and I don't want to take that away from anyone. So far, so good. The trouble starts when the prototype tries to grow up. -->

---

## Then the prototype tries to scale

- prompt chains are **fragile**
<!-- notes: small wording shifts break behavior -->
- outputs are **unreviewable**
<!-- notes: diffs hide intent, not just code -->
- there is **no contract**
<!-- notes: what the system *should* do is implicit -->
- regressions are **invisible**
<!-- notes: no harness, no replay, no audit trail -->

<!-- notes: Then you try to scale it, and four cracks appear. The prompt chains are fragile — a tiny change in wording breaks the behaviour. The outputs are unreviewable — the diff shows you what changed but not why. There's no contract — what the system is supposed to do lives only in someone's head. And regressions are invisible — nothing replays, nothing audits, so you only find the break in production. Every one of these is an engineering problem, not an intelligence problem. -->

---

## What production actually demands

| concern         | prompt-only       | everything-as-code      |
| --------------- | ----------------- | ----------------------- |
| reviewability   | "trust the model" | versioned artifacts     |
| reproducibility | run again, pray   | deterministic replay    |
| guardrails      | system prompts    | schemas + CI validation |
| change history  | chat log          | git history             |

the gap is not intelligence. it is **engineering discipline**.

<!-- notes: Put the two worlds side by side. Reviewability: prompt-only says "trust the model"; everything-as-code gives you versioned artifacts. Reproducibility: run again and pray, versus deterministic replay. Guardrails: a system prompt, versus schemas plus CI validation. Change history: a chat log you might lose, versus git history you can't. The gap between a weekend demo and a production system is not intelligence. It is engineering discipline. That's the whole thesis. -->

---

## History rhymes: the last code explosion

- **punch cards → digital storage** unlocked far more code
- the response was **software engineering** — not "type faster"
- **vibe coding → AI-everything** is the same moment, one cycle later

<!-- notes: This has happened before, almost exactly. When we went from punch cards to digital storage, the volume of code jumped by an order of magnitude — the first code explosion. And the response was not "write more code faster." The response was the invention of software engineering: structured programming, reviews, testing, version control. We are living the same moment one cycle later. Vibe coding to AI-generated everything is punch cards to digital storage, again. And the response, again, has to be engineering — not just better prompts. -->

---

## A meeting in 1968

NATO gathered the best programmers in Europe and asked: *why does every big software project fail?*

**we are having the exact same meeting in 2026.**

<!-- notes: In 1968, NATO pulled together the best programmers in Europe to answer one question: why does every large software project fail? The phrase they coined that week was brand new — "software engineering." Not a tool, not a language. A discipline. Because the old way, "just write more code," had run out of road. My claim is simple: we are having that exact same meeting again in 2026. Only this time the deliverable is everything-as-code, and the agenda is the three phrases we started with. -->

---

## The three-part response

- **do the right thing** → spec-as-code
- **do the thing right** → quality-as-code
- **the right level of power** → model + effort

<!-- notes: So here is the structured response, and it's the spine of the rest of the talk. Do the right thing: say what the system must do, in a spec the AI also reads — that's chapter two. Do the thing right: wrap the AI loop in automated checks that catch slips before a human does — that's chapter three, the harness. And the right level of power: deliberately choose the model and the effort for each task, which is how we stay sane while providers keep changing prices — that's chapter four. The brief, the safety net, and the throttle. All written down, all in git. -->

---

<!-- _class: invert -->

## 2. Do the right thing — spec-as-code

> if you can't write down what "done" means, how will the AI know when to stop?

<!-- notes: Chapter two: do the right thing. And the question that defines it — if you cannot write down what "done" means, how will the AI ever know when to stop? Doing the right thing is not about effort or cleverness. It's about deciding, in writing, what correct looks like before you build. That written decision is the spec. Let's see what that looks like in practice. -->

---

## Spec-driven development, in one slide

- write the **spec first** — plain text, says what to build
- generate tests and CI gates **from** the spec
- code and agents serve the spec — not the reverse

<!-- notes: Spec-driven development on a single slide. Step one: write the spec first — a plain-text file that states what the system should do. Step two: generate your validation, your tests, your CI gates from that spec, so the contract and the checks never drift apart. Step three: everything else — the code, the prompts, the agents — serves the spec, not the other way around. Think of it like a recipe before you cook. The spec is the contract; the AI is just an implementation detail. -->

---

## The architect / contractor analogy

you wouldn't hire a contractor and say *"vibe me a house."*

**spec-as-code is just giving the AI the blueprint.**

<!-- notes: An analogy that lands every time. You would never hire a contractor and say "vibe me a house." You'd hand them blueprints — a spec — and then inspect the work against them. Vibe coding, today, is hiring a brilliant, lightning-fast contractor and giving them no blueprint at all. Spec-as-code isn't some heavyweight process. It's just finally handing the AI the blueprint. That's it. -->

---

## Where OpenSpec fits

- turns specs into **versioned, executable** schemas
- changes are proposed, reviewed, archived **like code**
- each change ships: `proposal`, `design`, `specs`, `tasks`
- the cli validates **structure and readiness**

<!-- notes: OpenSpec, from Fission AI, is the tool I reach for. It turns specs into versioned, executable schemas. Changes are proposed, reviewed, and archived exactly like code. Each change ships as a small bundle of plain markdown — a proposal, a design, the specs themselves, and a task list. And the command-line tool validates the structure, the dependencies, and whether the change is actually ready to apply. So the spec stops being a wish and becomes something a machine can check. Doing the right thing becomes enforceable. -->

---

<!-- _class: tight -->

## Why OpenSpec to get started

| dimension      | OpenSpec                  | spec kit (GitHub)    | plan mode (built-in)   |
| -------------- | ------------------------- | -------------------- | ---------------------- |
| install        | `npm i -g @fission-ai/openspec` | `uv tool install specify-cli` | already in Claude Code, etc. |
| prereqs        | Node 20+                  | Python 3.11+, uv     | a supported agent      |
| workflow       | fluid, edit any artifact  | 7 rigid phases       | in-chat plan → approve |
| brownfield     | yes — designed for it     | greenfield-leaning   | session-scoped         |
| editor / agent | 25+ tools                 | 30+ tools            | agent-specific         |

**two commands and a markdown folder** — lowest friction to try SDD today.

<!-- notes: Why start with OpenSpec specifically? Compare three options. OpenSpec installs in one npm command, needs only Node, and lets you fluidly edit any artifact — and crucially it's built for brownfield, existing codebases. GitHub's spec kit is powerful but leans greenfield and pushes you through seven rigid phases. Built-in plan mode is great but session-scoped — and plan-mode specs are not versionable, so when you need a versioned, reviewable artifact, reach for OpenSpec change proposals instead. The headline: two commands and a markdown folder is the lowest-friction way to try spec-driven development today. -->

---

## The OpenSpec change lifecycle

1. `/ospx:ff <name>` — scaffold proposal, design, specs, tasks
2. `/ospx:apply` — implement against the spec
3. `/ospx:archive` — move the finished change to the archive

<!-- notes: Three slash commands wrap the whole workflow end to end. The first, fast-forward, scaffolds the entire change in one shot — proposal, design, specs, and tasks, all generated together. The second, apply, implements against that spec, checking off tasks as it goes. The third, archive, moves the completed change into the archive folder once it's done. And every single artifact is plain markdown, which means humans and agents are reading the exact same source. No translation layer, no drift. -->

---

<!-- _class: invert -->

## 3. A minimal OpenSpec example

this very deck is an OpenSpec change: `draft-sessionize-marp-deck/`.

<!-- notes: Let me make this concrete instead of abstract. This deck — the one you're watching — is itself an OpenSpec change called "draft sessionize marp deck." So the next few slides aren't a toy example. They're the actual proposal, spec, and tasks that produced what's on the screen right now. Let's walk through them. -->

---

## The proposal — why & what changes

```markdown
## Why
The Sessionize talk "Beyond the Vibe" needs a presentation-ready
slide deck that follows delaware brand guidelines. The existing
slide-deck.md is a thin outline and does not reflect delaware
brand voice, color palette, or the session takeaways.

## What Changes
- Add a delaware-branded MARP theme at docs/marp/themes/delaware.css
- Rewrite docs/marp/slide-deck.md covering the takeaways
- Add npm scripts to export HTML, PDF, and PPTX
- Add docs/marp/README.md documenting preview and export
```

<!-- notes: Every change starts with a proposal that answers two questions: why, and what changes. The why here: this talk needs a presentation-ready deck that follows delaware's brand, and the old outline didn't. The what: add a branded theme, rewrite the deck, add export scripts, document the workflow. Notice this is just readable markdown — no ceremony. Anyone on the team, technical or not, can read this and understand the intent before a single slide is generated. -->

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

a fail in this scenario is a fail in CI — not a surprise on stage.

<!-- notes: Here's where the spec gets teeth. This requirement says the repo must be able to export the deck to HTML, PDF, and PPTX. And the scenario underneath it is testable: when a developer runs the export command, then all three files must appear. That scenario is wired into CI. So if the deck ever fails to export, the build goes red — I find out in a pull request, not standing on a stage in front of you with a broken file. The spec doesn't just describe correctness; it enforces it. -->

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

proposal → spec → tasks → archive. the same loop every change follows.

<!-- notes: And finally the tasks — checkable and traceable. Each one is a checkbox: add the export tool, add the scripts, ignore the build folder, then verify. The verification tasks are the important part — run the export, eyeball the brand compliance, and validate the change. When all the boxes are ticked and validation passes, the change is archived. Proposal, spec, tasks, archive — that's the same loop every single change follows, whether it's a slide deck or a payment system. Consistency is the feature. -->

---

<!-- _class: invert -->

## 4. Do the thing right — the harness

> if the AI writes the code, who reviews the AI?

**spec-as-code builds the *right* thing. quality-as-code builds the thing *right*.**

<!-- notes: Chapter three, and the second phrase: do the thing right. The question that defines it — if the AI writes the code, who reviews the AI? The spec told us what good looks like. Now we need something that enforces it on every change, automatically, at the volume AI produces. Engineers call this layer the harness. Spec-as-code builds the right thing; quality-as-code, the harness, builds the thing right. This is your direct answer to the code explosion: you cannot review it all by hand, so you don't — the harness does. -->

---

## The trapeze analogy

A trapeze artist flies because the safety net exists.

Remove the net and the artist stops attempting the risky move.

<!-- notes: Picture a trapeze artist. The reason they attempt the spectacular, risky move is that there's a net below them. Take the net away and they stop trying — they play it safe and the show gets boring. The net is the harness: the automated checks, tests, and validation that make bold moves survivable. AI coding without a harness is the same trick without the net — one miss and you break the demo, or worse, you harm a customer. The net is what lets you move fast and stay safe at the same time. -->

---

## How context engineering hit a wall

- long tasks **drown in their own history**
- agents self-summarize and **lose detail**
- bigger context windows only **delayed** the failure

<!-- notes: A bit of recent history, because it explains why the harness matters now. Through 2023 to 2025 the big idea was context engineering — feed the model the right information at the right time with tools, RAG, and MCP. But it hit a wall. Long-running tasks drown in their own history. Agents try to free up space by summarizing themselves, and quietly lose the detail that mattered. And bigger context windows didn't fix it — they just delayed the moment it falls apart. The lesson: you can't solve this inside the model's head. You have to manage it from the outside. That's harness engineering. -->

---

## What a harness actually does

- **breaks** the goal into a structured plan
- **loops** the agent one task at a time
- **gives** each step a fresh, clean context
- **enforces** rules, retries, and exit conditions

The agent stays small. The harness keeps the goal.

<!-- notes: So what does a harness actually do? Four things. It breaks a large goal into a structured plan — think a requirements document mapped to discrete tasks. It loops the agent through those tasks one at a time. It gives each step a fresh, clean context and prompt, so there's no accumulated cruft dragging the model down. And it enforces the rules, retries, and exit conditions around every iteration. The slogan to remember: the agent stays small, the harness keeps the goal. The intelligence is rented; the discipline is yours. -->

---

## How the three layers fit together

<!-- source of truth: diagrams/three-layers.svg -->

![h:340 three nested layers: harness wraps context wraps prompt](diagrams/three-layers.svg)

<!-- notes: Here's how the layers nest. The innermost is the prompt — clever wording, the 2022 era. Around it is context — the right information at the right time. And wrapping both is the harness — the orchestration loop that manages the whole execution. Each layer contains the one inside it. And here's the connection back to chapter two: OpenSpec is a harness for behaviour. Specs, tasks, validate, archive — that's an outer loop keeping an AI honest about what it's supposed to build. -->

---

## Harness + spec, together

- harness runs **spec validation** on every output
- adds schema checks, replay, and audit logs
- AI is fast; the harness is **slow, boring, correct**

<!-- notes: Now watch the two halves click together. The harness runs spec validation on every single model output — so the contract from chapter two gets checked automatically, every time. It layers on schema validation, deterministic replay, and audit logs. The division of labour is the whole point: the AI is the fast, creative layer; the harness is the slow, boring, correct layer. And the spec is what tells the harness what "valid" even means. Open-source harnesses like Ralph and the Anthropic demos show how little code this actually takes — this is within reach today. -->

---

## Concrete: hooks (1/2 — code health)

| hook              | what it catches                       | tools                          |
| ----------------- | ------------------------------------- | ------------------------------ |
| **format / lint** | broken syntax, style drift            | prettier, eslint, ruff, gofmt  |
| **type check**    | bad signatures, wrong shapes          | tsc, mypy, pyright             |
| **unit tests**    | regressions on the touched module     | jest, pytest, go test          |
| **build / smoke** | the change compiles and boots         | npm build, docker build        |

<!-- notes: Let's get concrete about what's in the net. The first set of hooks guards code health. Format and lint catch broken syntax and style drift. Type checks catch bad signatures and wrong shapes. Unit tests catch regressions on the part you just touched. Build and smoke confirm the thing actually compiles and boots. None of this is exotic — it's the tooling you already know. The shift is that a red hook doesn't merge and complain to a human. It feeds the failure straight back into the loop as input, and the agent tries again. -->

---

## Concrete: hooks (2/2 — contract & artifacts)

| hook                  | what it catches                       | tools                    |
| --------------------- | ------------------------------------- | ------------------------ |
| **spec validation**   | output violates the OpenSpec schema   | openspec validate, ajv   |
| **policy / security** | secrets, unsafe deps, license issues  | gitleaks, semgrep, opa   |
| **diagrams as code**  | broken mermaid / plantuml sources     | mermaid-cli, plantuml    |
| **MARP all formats**  | deck breaks in HTML, PDF, or PPTX     | `npm run marp:all`       |

<!-- notes: The second set of hooks guards the contract and the artifacts. Spec validation catches output that violates the OpenSpec schema — that's the spec enforcing itself. Policy and security hooks catch leaked secrets, unsafe dependencies, license problems. Diagrams-as-code catches broken diagram sources. And the MARP hook catches this deck breaking in any of its three export formats. The principle: every "as code" artifact gets a hook, and the deck is no exception. If it can be checked by a machine, it should be. -->

---

## Hooks in practice: GitHub Actions on every PR

- every PR runs tests **and** deploys a preview
- only then do I approve — AI-drafted or not

```yaml
on: pull_request
jobs:
  test-and-preview:
    steps:
      - run: npm ci && npm test
      - run: npm run build
      - uses: azure/webapps-deploy@v3   # deploy to a per-pr slot
```

<!-- notes: Here's the harness in real life. On every pull request, GitHub Actions runs the tests and then deploys to a preview slot — a live, throwaway copy of the change. Only after both of those do I approve it, and that's true whether the code was AI-drafted or hand-written. The automated checks gate the merge; the deployed preview gates me, the human. Two gates, two jobs: machines verify the mechanics, I verify it actually feels right. That's doing the thing right at scale. -->

---

## Adversarial AI quality gates

- **critic** — reviews the diff against the spec
- **red-team** — probes edge cases and injection
- **rubric grader** — scores clarity and traceability
- **layout cop** — fails the build if a slide overflows

<!-- notes: Hooks catch mechanical failures. But some failures are about judgment, and for those you set AI against AI — adversarial gates. A critic model reviews the diff against the spec. A red-team model probes edge cases and prompt injection. A rubric grader scores clarity, completeness, and whether each change traces back to a requirement. And my favourite, the layout cop, actually renders this deck and fails the build if any slide overflows its frame and hides text at the bottom. These run in parallel with the hooks. All gates green, and only then does the change advance. -->

---

## The agent loop, end to end

<!-- source of truth: diagrams/agent-loop.mmd (mermaid) and diagrams/agent-loop.svg (rendered) -->

![h:410 agent loop diagram](diagrams/agent-loop.svg)

<!-- notes: Here's the whole loop in one picture. The harness hands the agent one task with a fresh context. The agent produces a change. The hooks and the AI gates run. Green, and it advances to the next task. Red, and the failure feeds back in and the agent retries. Round and round, one small task at a time, until the spec is satisfied. This is what doing the thing right looks like when the AI is doing the typing — a disciplined loop, not a leap of faith. -->

---

<!-- _class: invert -->

## 5. The right level of power

> the most powerful model is rarely the right model.

the third phrase — and the answer to **shifting AI pricing**.

<!-- notes: Chapter four, the third phrase, and the one that's new this year: the right level of power. Here's the provocation — the most powerful model is rarely the right model. Power means model capability times reasoning effort. And this is the phrase that answers the pricing pressure we opened with. When providers keep re-pricing models, retiring cheap ones, and changing limits, the discipline that protects you is matching the power you spend to the job in front of you. Let me make that practical. -->

---

## Why power is now a first-class decision

- providers **reprice** models constantly
- "free" tiers **expire**; limits shift
- over-powering wastes money; under-powering wastes loops

<!-- notes: Why does this deserve its own chapter now, when nobody talked about it two years ago? Because the economics turned volatile. Providers reprice models on a whim. The cheap workhorse you depend on can get deprecated. Free tiers expire and rate limits move. And there are two ways to get it wrong, not one. Over-power a task — run your most expensive model on a rename — and you burn money and time for nothing. Under-power it — cheap model on a hard architecture call — and it produces garbage the harness rejects, so you waste whole loops. The right level of power is the sweet spot between those two failures. -->

---

## The power dial

| task type                         | level  | example                  |
| --------------------------------- | ------ | ------------------------ |
| mechanical — format, rename       | low    | small / fast model       |
| standard — implement a known task | medium | mid-tier model           |
| ambiguous — architecture, design  | high   | premium model + effort   |

<!-- notes: Think of power as a dial, not a switch. Mechanical work — formatting, renames, boilerplate — turn the dial low: a small, fast, cheap model is not just adequate, it's better, because it's quicker and you're iterating. Standard work — implementing a task you've already specced — sits in the middle with a solid mid-tier model. And ambiguous work — architecture, design, anything with real judgment or real stakes — that's where you turn the dial up to a premium model with high reasoning effort. The skill is reading the task and choosing the level on purpose, instead of defaulting to "biggest model for everything." -->

---

## Two dials, not one

- **model** — capability you rent
- **effort** — reasoning depth, plan mode, gate count

<!-- notes: And it's actually two dials, not one. The first is the model — how much raw capability you rent for this task. The second is effort — how much reasoning depth you ask for, how deep your plan mode goes, how many verification gates you stack on. A mid-tier model with high effort can beat a premium model run lazily, and at a fraction of the cost. So before reaching for a bigger model, ask whether you just need more effort from a smaller one. Often you do. Power is the product of the two — tune both. -->

---

## The harness picks the power

- cheap model **drafts**, premium model **reviews**
- escalate only when a gate **fails**
- routing lives in the harness — **versioned, swappable**

<!-- notes: Here's where it all connects, and it's the satisfying part. The harness from chapter three is exactly where power routing lives. A cheap, fast model drafts the change; a premium model only steps in as the critic, the reviewer. You escalate to more power only when a gate fails and the task proves it's hard. And because the routing is just configuration in the harness, it's versioned and swappable — when a provider changes its prices next month, you change a config line, not your architecture. The harness doesn't just enforce quality; it spends your money wisely. -->

---

## Power, portability, and lock-in

- everything-as-code is **provider-agnostic**
- specs and harness **outlive** any one model
- swap providers when **pricing moves** — keep the brief

<!-- notes: One more reason everything-as-code matters, and it ties the whole talk together. Because your specs, your harness, your prompts are all plain text and provider-agnostic, they outlive any single model or vendor. When pricing moves — and it will — you swap the provider underneath and keep the brief, the safety net, and the routing intact. That's the deepest hedge against shifting AI pricing: don't bet your system on one provider's price list. Own the spec and the harness, rent the intelligence, and let the right level of power be a dial you control. -->

---

## Does the answer fit the challenge?

| 2026 challenge        | the response                          |
| --------------------- | ------------------------------------- |
| explosion of code     | spec (right thing) + harness (right way) |
| can't review it all   | harness reviews every change          |
| shifting AI pricing   | power dial + provider portability     |
| vendor lock-in        | everything-as-code, plain & swappable |

<!-- notes: Let's check our work, because I promised the solution would match the problem. Explosion of code? Answered by the spec doing the right thing and the harness doing it right. Can't review it all by hand? The harness reviews every change so you don't have to. Shifting AI pricing? Answered by the power dial — matching model and effort to the task — plus portability across providers. Vendor lock-in? Answered by everything-as-code being plain text and swappable. Three phrases, two pressures, and every box ticked. The response fits the challenge. -->

---

<!-- _class: invert -->

## Building MARP slides from markdown

even the deck ships through the same loop.

<!-- notes: Last chapter, and it's the proof of the pudding. Everything I've described — spec, harness, the right level of power — produced this deck. The slides aren't an exception to the philosophy; they're an example of it. Let me quickly show you how the deck itself is just code. -->

---

## Why MARP for talks like this

- slides as **plain markdown** — diffable, CI-friendly
- themes are **css** — the brand lives in one file
- one source, **many outputs** — html, pdf, pptx

<!-- notes: Why MARP for a talk like this? Because the slides are plain markdown — diffable, reviewable, CI-friendly, just like any other artifact. The theme is a single CSS file, so the entire delaware brand lives in one place and one change re-skins every slide. And one markdown source exports to HTML, PDF, and PowerPoint. It fits the everything-as-code story perfectly: even the deck is code, which is why it could ride through the exact same spec-and-harness loop as a feature. -->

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

<!-- notes: The entire authoring loop is three commands. Install once. Add the MARP extension for VS Code and you get a live preview that updates as you type. And one export command produces every format. The outputs land in the dist folder — HTML, PDF, and PPTX — and those are what get checked by the MARP hook we saw earlier. Three commands, and your slides are a first-class, testable artifact. -->

---

## The deck in 4 lines of front matter

```yaml
---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---
```

then write markdown. separate slides with `---`. that's the whole API.

<!-- notes: And here's the entire configuration surface — four meaningful lines of front matter. Turn MARP on, pick the delaware theme, set the aspect ratio, enable page numbers, set the footer. After that, you just write markdown, and you separate slides with three dashes. That is the whole API. There's no proprietary editor, no binary file to wrestle with version control — just text you can review like anything else. -->

---

## The takeaway

**do the right thing** — write the spec.
**do the thing right** — run the harness.
**use the right level of power** — match model and effort to the job.

<!-- notes: So here's everything in three lines. Do the right thing: write the spec, so the AI can't drift from what correct means. Do the thing right: run the harness, so every change gets checked at the speed AI produces them. And use the right level of power: match the model and the effort to the job, so you stay fast, sane, and solvent while the providers keep changing the rules. AI writes the lines. These three disciplines keep the architecture standing. -->

---

## The on-ramp

- start with **one spec file**
- add **one automated check**
- pick the **right model** for the next task

<!-- notes: And you don't have to do all of this at once — please don't. The on-ramp is tiny. Write one spec file for the next thing you build. Add one automated check around it. And the next time you reach for an AI, pause for two seconds and pick the right level of power for that specific task instead of defaulting to the biggest model. One spec, one check, one deliberate model choice. That's the whole start. Everything else compounds from there. -->

---

## One last provoking question

> a year from now, when an AI writes 90% of your code —
> will the other 10% be the part that thinks, or the part that cleans up?

<!-- notes: Let me leave you with the question I can't stop thinking about. A year from now, when the AI is writing ninety percent of your code, what will your ten percent be? Will it be the part that thinks — the specs, the harness, the deliberate choices about power — or will it be the part that cleans up the mess the vibe left behind? Do the right thing, do the thing right, with the right level of power. That's how you stay in the first group. Thank you. -->

---

<!-- _class: tight -->

## References — screenshot this slide

<!-- _class: tight -->

 OpenSpec (Fission.AI): https://github.com/Fission-AI/OpenSpec
 GitHub spec kit: https://github.com/github/spec-kit
 Ralph (Anthropic demos): https://www.anthropic.com/demos
 Claude Code plan mode: https://docs.claude.com/en/docs/claude-code/common-workflows
 MARP: https://marp.app
 GitHub Copilot customization: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions
 simple-git-hooks: https://github.com/toplenboren/simple-git-hooks

<!-- notes: This is the screenshot slide — every link from the talk in one place: OpenSpec, GitHub's spec kit, the Ralph and Anthropic harness demos, Claude Code's plan mode, MARP, Copilot customization, and simple-git-hooks. Take a photo now; I'll pause for a second. -->

---

## Learn more

- delaware Information Excellence
- OpenSpec repo & quickstart
- MARP export options

<!-- notes: A few places to go deeper. delaware's Information Excellence practice at delaware.pro/excellence. The OpenSpec repo and its quickstart to try spec-driven development today. And the MARP docs for the full export options. And of course, reach out to me directly — Singgih.Cahyono@delaware.pro — I'm always happy to keep this conversation going. -->

---

<!-- _class: hero -->
![bg fit](questions.png)

<!-- notes: That's the talk. Do the right thing, do the thing right, with the right level of power. I'd love your questions — what's the first thing you're going to spec, check, or right-size when you get back to your repo? -->
