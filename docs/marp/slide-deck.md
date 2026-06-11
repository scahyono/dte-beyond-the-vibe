---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---

<!-- _class: hero -->
<!--
notes:
⏱ this slide 0:15  ·  🎯 target 0:15 / 22:00
PURPOSE: open, set the tone.
- Warm welcome. ~22-minute talk, brisk pace, one idea per slide.
- One spine runs through everything: "do the right thing, AND do the thing right."
➜ Next: who I am, in 25 seconds.
-->
![bg fit](title.png)

# Beyond The Vibe

### Architecting the Everything-as-Code (EaC) Future

Singgih Cahyono

---

## Who am I

**Singgih Cahyono**

- **Information Excellence Consultant** at **delaware**
- **Innovation Team** at **EIB** — OpenText & European Sovereign AI
- **Decades** of software engineering; **AI-assisted** lately

<!--
notes:
⏱ this slide 0:25  ·  🎯 target 0:40 / 22:00
PURPOSE: 30-sec credibility, no more.
- IE consultant on the EIB innovation team.
- Long engineering background; AI-assisted development recently.
- Contact: Singgih.Cahyono@delaware.pro
➜ Next: a story you'll recognise.
-->

---

## A short story

A developer **vibe-codes a feature** on a Friday afternoon.

- **Monday** — merged and **live in production**
- **Tuesday** — it **breaks under real load**: no tests, no spec
- the only "documentation" is a **chat history** no one can re-open

This **keeps happening**. Today: **why — and what to do instead.**

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 1:35 / 22:00
PURPOSE: the relatable hook that frames the whole talk.
- Walk the timeline: Friday magic → Monday live → Tuesday breakage.
- The pain isn't the AI — it's the missing safety net around it.
- This talk is for anyone who wants AI speed AND production reliability. No CS degree needed — we define terms as we go.
➜ Next: four words to keep in your pocket.
-->

---

## A plain-language glossary

- **vibe coding** — describe what you want; the AI writes the code
- **software engineering** — the habits that keep code working as it grows: reviews, tests, version control, specs
- **everything-as-code (EaC)** — write *everything* about a system as plain text you can review and version
- **spec** — a written description of what the system *should* do, before you build it

Keep these **four words** in your pocket.

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 2:20 / 22:00
PURPOSE: shared vocabulary so no one is lost later.
- Read the four terms plainly; don't over-explain.
- Everything that follows builds on these.
➜ Next: the tension every team feels in 2026.
-->

---

## 2026 — two pressures, one spine

Every team is pulled by **two forces** at once:

- **Ship faster** — AI now writes **most of the code**
- **Hand it over cleanly** — someone has to **run it, debug it, own it**

The whole talk hangs on one line:

→ **do the right thing**, *and* **do the thing right**.

<!--
notes:
⏱ this slide 1:00  ·  🎯 target 3:20 / 22:00
PURPOSE: the anchor slide — say the spine out loud.
- Speed pulls one way; production ownership pulls the other.
- "Right thing" = build what's actually needed (the spec).
- "Thing right" = build it so it holds up (the safety net).
- Repeat the line slowly — it returns three more times.
➜ Next: Part 1 — the honeymoon, and the hangover.
-->

---

<!-- _class: invert -->

## 1 · The honeymoon and the hangover

> show of hands: who has shipped something they **couldn't fully explain** a week later?

<!--
notes:
⏱ this slide 0:20  ·  🎯 target 3:40 / 22:00
PURPOSE: section divider + quick audience moment.
- Ask the question, pause, let hands go up (almost all do).
- "Good — you're exactly who this is for."
➜ Next: why the honeymoon feels so good.
-->

---

## Vibe coding: the honeymoon

- natural-language prompts → **working code in seconds**
- demos feel like **magic**; the first iteration **ships fast**
- agents chain tools and **"just figure it out"**

so far, so good.

<!--
notes:
⏱ this slide 0:40  ·  🎯 target 4:20 / 22:00
PURPOSE: be honest — the upside is real.
- Genuine speed, genuine wins. Don't sneer at it.
- Set up the turn: this is the honeymoon, not the marriage.
➜ Next: what happens when the prototype meets reality.
-->

---

## Then the prototype tries to scale

- prompt chains are **fragile** — small wording shifts break behavior
- outputs are **unreviewable** — diffs hide intent, not just code
- there is **no contract** — what it *should* do is implicit
- regressions are **invisible** — no harness, no replay, no audit trail

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 5:15 / 22:00
PURPOSE: name the four failure modes crisply.
- Fragile, opaque, no contract, silent regressions.
- These map directly to what production will demand next slide.
➜ Next: what production actually asks for.
-->

---

## What production actually demands

| concern         | prompt-only       | everything-as-code      |
| --------------- | ----------------- | ----------------------- |
| reviewability   | "trust the model" | versioned artifacts     |
| reproducibility | run again, pray   | deterministic replay    |
| guardrails      | system prompts    | schemas + CI validation |
| change history  | chat log          | git history             |

the gap is not intelligence. it is **engineering discipline**.

<!--
notes:
⏱ this slide 0:50  ·  🎯 target 6:05 / 22:00
PURPOSE: contrast table — left is the pain, right is the fix.
- Walk one row, then let the table speak.
- Land the line: the gap is discipline, not smarter models.
➜ Next: we've solved this exact problem before.
-->

---

## History rhymes — we've been here

- **punch cards → digital storage**: code volume jumped an **order of magnitude**
- the response was **not** "write more code, faster"
- **1968** — NATO gathered Europe's best programmers and coined **"software engineering"**: a *discipline*, not a tool
- **vibe coding → AI-generated everything** is the **same moment**, one cycle later

We're having the **same meeting in 2026**. The deliverable: **everything-as-code**.

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 7:00 / 22:00
PURPOSE: the historical analogy — merged punch-cards + 1968 NATO.
- Last code explosion was answered with discipline, not speed.
- 1968 named the discipline; 2026 is our turn to name ours.
- Keep it tight — one beat per bullet, don't linger on history.
➜ Next: what "everything-as-code" actually means.
-->

---

## Everything-as-code — a trend, not a method

Everything that shapes the system — **prompts, agents, infra, docs, even this deck** — is now **code, schema, or spec** in the repo. Every "as code" artifact is:

- **plain text** — diffable, reviewable, greppable
- **version-controlled** — git is the system of record
- **machine-validatable** — linters, schemas, CI gates

EaC names *where* we're headed. It does **not** tell you **how** to engineer it — that's the rest of this talk.

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 7:55 / 22:00
PURPOSE: define EaC, then immediately limit the claim.
- Three shared traits: plain text, versioned, machine-validatable.
- Vibe coding is the newest member of this family — and needs the most scaffolding.
- Crucial framing: EaC is the trend; the engineering is what comes next.
➜ Next: the two practices that supply the "how".
-->

---

## The two halves of the response

If EaC is the *trend*, two practices are the *engineering*:

- **spec-as-code** — say *what* the system must do, in a file the AI also reads
- **quality-as-code** — automated checks that catch slips before humans do

Think of them as **the brief** and **the safety net**. Both written down. Both in git.

<!--
notes:
⏱ this slide 0:40  ·  🎯 target 8:35 / 22:00
PURPOSE: the bridge — restate the spine as two concrete practices.
- Spec-as-code = the brief = "do the right thing."
- Quality-as-code = the safety net = "do the thing right."
- These are Parts 2 and 3.
➜ Next: Part 2 — do the right thing.
-->

---

<!-- _class: invert -->

## 2 · Do the right thing — spec-as-code

> if you can't write down what **"done"** means, how will the AI know **when to stop**?

<!--
notes:
⏱ this slide 0:20  ·  🎯 target 8:55 / 22:00
PURPOSE: section divider — the "right thing" half.
- Read the question, let it land.
➜ Next: spec-driven development in one slide.
-->

---

## Spec-driven development, in one slide

- write the **spec first** — a plain-text file that says what the system should do
- generate **validation, tests, and CI gates** *from* that spec
- code, prompts, and agents **serve the spec**, not the other way around

Like a **recipe before you cook**. The spec is the **contract**; the AI is just an implementation detail.

<!--
notes:
⏱ this slide 0:50  ·  🎯 target 9:45 / 22:00
PURPOSE: the core idea — spec first, everything serves it.
- Recipe analogy: you write the recipe before you cook.
- The AI implements the contract; it doesn't define it.
➜ Next: the analogy that makes it click.
-->

---

## The architect / contractor analogy

- you wouldn't hire a contractor and say *"vibe me a house"*
- you'd give them **blueprints** — a spec — and **inspect the work against them**
- vibe coding = a brilliant, fast contractor with **no blueprint**
- spec-as-code = just… **giving the AI the blueprint**

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 10:30 / 22:00
PURPOSE: the blueprint analogy — the memorable beat of this section.
- No one says "vibe me a house" — yet we do it with code.
- Spec = the blueprint you inspect against.
➜ Next: the tool that makes specs executable.
-->

---

## Where OpenSpec fits — and how a change flows

- **OpenSpec (Fission.AI)** turns specs into **versioned, executable schemas** — proposed, reviewed, archived like code
- each change ships **`proposal`, `design`, `specs`, `tasks`** — all plain markdown
- three slash commands wrap the loop end to end:
  1. `/ospx:ff <name>` — **scaffold** the change
  2. `/ospx:apply` — **implement** against the spec, checking off tasks
  3. `/ospx:archive` — **file** the completed change

Humans and agents read the **same source**.

<!--
notes:
⏱ this slide 1:00  ·  🎯 target 11:30 / 22:00
PURPOSE: introduce OpenSpec + its lifecycle (two ideas, one slide).
- Specs become versioned, reviewable artifacts — like code.
- Three commands: scaffold → apply → archive.
- The on-ramp is low: Node 20+, npm install, brownfield-friendly. (Skip the tool-comparison detail unless asked.)
➜ Next: make it concrete — this deck is the example.
-->

---

## The proposal — why & what changes

```markdown
## Why
The Sessionize talk "Beyond the Vibe" needs a presentation-ready
slide deck that follows delaware brand guidelines. The existing
slide-deck.md is a thin outline.

## What Changes
- Add a delaware-branded MARP theme
- Rewrite the deck covering all four takeaways
- Add npm scripts to export HTML, PDF, and PPTX
- Add a README documenting preview and export
```

→ this very deck is an OpenSpec change: `draft-sessionize-marp-deck/`.

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 12:15 / 22:00
PURPOSE: show the spec is real — this deck IS the example.
- The proposal states why + what, in plain markdown.
- Point out: the slides you're watching were built this way.
➜ Next: the part CI actually enforces.
-->

---

## The spec — a scenario CI enforces

```markdown
### Requirement: Multi-format export scripts
The repository SHALL provide npm scripts that export the deck
to HTML, PDF, and PPTX under docs/marp/dist/.

#### Scenario: Aggregate export produces all formats
- WHEN a developer runs `npm run marp:all`
- THEN docs/marp/dist/ contains slide-deck.html,
       slide-deck.pdf, and slide-deck.pptx
```

a fail in this scenario is a **fail in CI** — not a surprise on stage.

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 13:10 / 22:00
PURPOSE: the payoff of the "right thing" half — an enforceable contract.
- WHEN/THEN scenario = machine-checkable, not vibes.
- If the deck won't export, CI catches it before the talk does.
➜ Next (skippable): how tasks stay traceable.
-->

---

## The tasks — checkable, traceable

```markdown
## 3. Export tooling
- [x] 3.1 Add @marp-team/marp-cli to devDependencies
- [x] 3.2 Add npm scripts: marp:html/pdf/pptx + marp:all
- [x] 3.3 Add docs/marp/dist/ to .gitignore

## 5. Verification
- [x] 5.1 Run `npm run marp:all`; confirm all three outputs
- [x] 5.2 Visually confirm brand compliance
- [x] 5.3 Run `openspec validate`
```

proposal → spec → tasks → archive. the **same loop** every change follows.

<!--
notes:
⏱ this slide 0:35  ·  🎯 target 13:45 / 22:00  ·  ⚠ SKIPPABLE
PURPOSE: close the spec loop with the task list.
SKIP IF BEHIND: the previous slide already proves the loop; jump to Part 3. Just say "tasks are checkable boxes — same loop — moving on."
- Tasks are traceable, checked-off, auditable.
➜ Next: Part 3 — do the thing right.
-->

---

<!-- _class: invert -->

## 3 · Do the thing right — quality-as-code

> if the AI writes the code, **who reviews the AI**?

**spec-as-code builds the *right* thing. quality-as-code builds the thing *right*.**

<!--
notes:
⏱ this slide 0:20  ·  🎯 target 14:05 / 22:00
PURPOSE: section divider — the "thing right" half.
- Read the question; restate the spine one more time.
➜ Next: why a safety net changes behaviour.
-->

---

## The trapeze analogy

- a trapeze artist flies because the **safety net** exists
- remove the net → the artist **stops attempting** the risky move

The net is the **harness**: automated checks, tests, and validation that make **bold moves possible**.

AI coding without a harness is the **same trick — with no net**.

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 14:50 / 22:00
PURPOSE: the trapeze analogy — the memorable beat of this section.
- The net doesn't slow the artist; it's what lets them attempt more.
- The harness is that net for AI coding.
➜ Next: how we got to "harness engineering".
-->

---

## prompt → context → harness

- **2022 — prompt engineering** — tiny context (~4k tokens); **wording** was the lever
- **2023–25 — context engineering** — tool calling, MCP, RAG: feed the model **what it needs**
- **2026 — harness engineering** — manage the **execution loop**, not just the context

<!--
notes:
⏱ this slide 0:50  ·  🎯 target 15:40 / 22:00
PURPOSE: three eras in one slide — show the trajectory.
- Lever moved: wording → context → the loop itself.
- We now engineer the loop, not just the prompt.
➜ Next (skippable): the picture of how they nest.
-->

---

## How the three layers nest

<!-- source of truth: diagrams/three-layers.svg -->

![h:340 three nested layers: harness wraps context wraps prompt](diagrams/three-layers.svg)

OpenSpec is a harness for *behavior*: **specs + tasks + validate + archive**.

<!--
notes:
⏱ this slide 0:30  ·  🎯 target 16:10 / 22:00  ·  ⚠ SKIPPABLE
PURPOSE: one visual to anchor the three eras.
SKIP IF BEHIND: the words on the previous slide already carry it — skip the diagram and go to "what a harness does".
- Harness wraps context wraps prompt. OpenSpec = a behaviour harness.
➜ Next: what the harness concretely does.
-->

---

## What a harness actually does

- **breaks** a large goal into a **structured plan**
- **loops** the agent through tasks **one at a time**
- **gives** each step a **fresh, clean context** — no accumulated cruft
- **enforces** rules, retries, and exit conditions every iteration

The agent stays **small**. The harness **keeps the goal**.

<!--
notes:
⏱ this slide 0:50  ·  🎯 target 17:00 / 22:00
PURPOSE: demystify the harness — it's just plan/loop/fresh-context/enforce.
- Why it beats bigger context windows: long tasks drown in their own history; the harness resets each step.
- Land the line: agent small, harness holds the goal.
➜ Next: the concrete checks — hooks.
-->

---

## Concrete: the hooks every change hits

| hook              | what it catches                       | tools                          |
| ----------------- | ------------------------------------- | ------------------------------ |
| **format / lint** | broken syntax, style drift            | prettier, eslint, ruff         |
| **type / tests**  | bad shapes, regressions               | tsc, mypy, jest, pytest        |
| **spec validation** | output violates the OpenSpec schema | openspec validate, ajv         |
| **policy / security** | secrets, unsafe deps, licenses    | gitleaks, semgrep, opa         |
| **MARP all formats** | deck breaks in HTML/PDF/PPTX       | `npm run marp:all`             |

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 17:55 / 22:00
PURPOSE: make "quality-as-code" tangible — merged code-health + contract hooks.
- Mechanical checks (lint/types/tests) + contract checks (spec/policy/artifacts).
- Every "as code" artifact gets a hook — the deck is no exception.
- Red = feedback for the loop, not a blocked human.
➜ Next (skippable): how this runs in CI.
-->

---

## Hooks in practice: GitHub Actions on every PR

- every PR runs **unit tests** *and* deploys to a **preview slot**
- only then do I **approve** — AI-drafted or not

```yaml
on: pull_request
jobs:
  test-and-preview:
    steps:
      - run: npm ci && npm test
      - run: npm run build
      - uses: azure/webapps-deploy@v3   # per-pr preview slot
```

automated checks gate the **merge**; the deployed preview gates **me**.

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 18:40 / 22:00  ·  ⚠ SKIPPABLE
PURPOSE: ground hooks in a real pipeline.
SKIP IF BEHIND: the hooks table already makes the point. Say "all of this runs on every PR in CI" and move to AI gates.
- CI gates the merge; the live preview gates the human.
➜ Next: the checks that need judgment.
-->

---

## Concrete: adversarial AI quality gates

hooks catch *mechanical* failures. AI gates catch *judgment* ones.

- **critic** — second model reviews the diff against the spec
- **red-team** — probes edge cases and prompt injection
- **rubric grader** — scores clarity, completeness, traceability
- **layout cop** — renders this deck and **fails the build** if a slide overflows

run in parallel with hooks. **all gates green → advance.**

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 19:25 / 22:00
PURPOSE: the frontier of quality-as-code — AI reviewing AI.
- Mechanical hooks + judgment gates run together.
- The layout cop literally guards these slides.
➜ Next: bring it home — even the deck ships this way.
-->

---

## Even these slides ship the same loop

- slides as **plain markdown** — diffable, reviewable, CI-friendly
- the theme is **CSS** — the brand lives in **one file**
- one source, **many outputs**: `npm run marp:all` → HTML, PDF, PPTX
- the deck is **code**, gated by the same hooks as everything else

so this talk **practices what it preaches**.

<!--
notes:
⏱ this slide 0:55  ·  🎯 target 20:20 / 22:00
PURPOSE: close the loop — MARP makes the deck part of the system.
- Four lines of front matter + markdown is the whole API; separate slides with ---.
- Habits: one idea per slide, code fences over screenshots, commit and let CI render.
- Payoff line: the deck obeys the same spec + quality loop as the product.
➜ Next: the takeaway.
-->

---

## The takeaway

- AI writes the lines. **Everything-as-code keeps the architecture standing.**
- **spec-as-code** says *what*. **quality-as-code** enforces *how*.
- **markdown** is the shared substrate — even these slides ship the same loop.

Start with **one spec file**. Add **one automated check**. That's the on-ramp.

<!--
notes:
⏱ this slide 0:45  ·  🎯 target 21:05 / 22:00
PURPOSE: recap the spine + give a concrete first step.
- Right thing + thing right, one last time.
- Don't boil the ocean: one spec file, one check. Start Monday.
➜ Next: the question I'll leave you with.
-->

---

## Food for thought

> a year from now, when an AI writes **90% of your code** —
> will the other **"10%"** be the part that **thinks**, or the part that **cleans up**?

everything-as-code is how you **stay in the first group**.

<!--
notes:
⏱ this slide 0:40  ·  🎯 target 21:45 / 22:00
PURPOSE: end on a sharp, memorable question.
- Ask it, pause, don't answer for them.
- Then: "everything-as-code is how you stay in the first group."
➜ Next: references, then Q&A.
-->

---

<!-- _class: tight -->

## Learn more

 This slide repo: https://github.com/scahyono/dte-beyond-the-vibe
 
 OpenSpec (Fission.AI): https://github.com/Fission-AI/OpenSpec
 GitHub spec kit: https://github.com/github/spec-kit
 Claude Code plan mode: https://docs.claude.com/en/docs/claude-code/common-workflows
 
 MARP: https://marp.app
 
<!-- notes: Tell the room to snap a photo — don't read these aloud. -->

---

<!-- _class: hero -->
<!-- notes: Closing. Thank the audience. Open the floor for questions. -->
![bg fit](questions.png)
