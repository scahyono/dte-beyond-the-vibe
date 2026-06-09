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

<!-- notes:
[⏱ 0:25 | clock 0:25 | TRIMMED: 37 slides ≈ 17:00 spoken + ~3 min interaction → lands inside 20:00]
[Legend: ⏱ this slide | clock = cumulative target | ✂ optional — drop only if running long]
• Spine = 3 phrases: do the right thing, do the thing right, use the right level of power.
• "Right level of power" = the right model + right effort, no more, no less.
• Everything today hangs off these three.
-->

---

## Who am I

**Singgih Cahyono**

- AI-assisted software engineering
- Spec-Driven Development
- Infrastructure-as-Code

<!-- notes:
[⏱ 0:15 | clock 0:40]
• Engineer: AI-supported architecture, automation, Everything-as-Code.
• Day-to-day: Spec-Driven Dev, IaC, workflow automation → reliable, enterprise-ready AI.
• Contact: Singgih.Cahyono@delaware.pro.
-->

---

## A short story

A founder ships a vibe-coded SaaS in a weekend. Monday: paying customers.
Tuesday: the app is under attack; the database is leaking; the bill is exploding —
and the only "spec" is a chat history he can't even re-open.

This really happened. It keeps happening. **Today we look at why — and what to do instead.**

<!-- notes:
[⏱ 0:42 | clock 1:22]
• Founder builds a SaaS over a weekend — pure prompting, no engineering.
• Mon: paying customers. Tue: under attack, DB leaking, cloud bill exploding.
• Only record = a chat history he can't even re-open.
• Really happened, keeps happening. The talk = why, and what to do instead.
-->

---

## 2026: two pressures nobody opted into

- code is **exploding**
- AI pricing keeps **shifting**

<!-- notes:
[⏱ 0:28 | clock 1:50]
• Two things changed underneath all of us in 2026.
• Code is exploding: AI drafts more in a day than a team wrote in a month — no human reviews it all.
• Pricing keeps moving: models repriced, cheap ones retired, limits + free tiers shift.
• Ship more code than ever, on a floor that won't stay still. Hold both — the answer must address each.
-->

---

## A plain-language glossary

- **vibe coding** — describe what you want, AI writes the code
- **software engineering** — the habits that keep code working as it grows
- **everything-as-code (EaC)** — write *everything* as reviewable, versioned text
- **spec** — what the system *should* do, written before you build
- **the right level of power** — the model capability + effort you spend on a task

<!-- notes:
[⏱ 0:30 | clock 2:20]
• Five words for your pocket — the rest builds on them.
• Vibe coding = describe in plain language, AI writes the code.
• Software engineering = the boring-but-priceless habits: reviews, tests, version control, specs.
• Everything-as-code = write *everything* (specs, docs, diagrams, slides) as reviewable, versioned text.
• Spec = what the system should do, written before you build.
• Right level of power = model capability + reasoning effort, dialled to the job.
-->

---

## So here's the question

> When the AI writes most of the code,
> what is the job that's actually left for us?

<!-- notes:
[⏱ 0:22 | clock 2:42]
• The question this whole talk answers: AI writes 80–90% of the code — what's left for humans?
• It is NOT typing faster.
• It's three things, mapped onto the two pressures. Here's the shape before we earn it.
-->

---

## The answer, in three phrases

- **do the right thing** — a spec the AI can't drift from
- **do the thing right** — a harness that catches every slip
- **the right level of power** — the right model and effort for the job

<!-- notes:
[⏱ 0:40 | clock 3:22]
• The whole talk on one slide.
• Do the right thing = a spec the AI can't quietly drift from.
• Do the thing right = an automated safety net (a harness) that catches slips before a human sees them.
• Right level of power = match model + effort: cheap/fast where mechanical, premium/careful where judgment matters.
• First two answer the code explosion; the third answers pricing.
-->

---

<!-- _class: invert -->

## 1. The honeymoon and the hangover

> show of hands: who has shipped something they couldn't fully explain a week later?

<!-- notes:
[⏱ 0:20 | clock 3:42 | PACE: aim ~3:40 | show of hands adds ~15s buffer]
• Show of hands, be honest — who shipped something they couldn't fully explain a week later? (Most hands.)
• That gap between shipping and understanding = the honeymoon ending.
• Why it ends — and why bigger context windows / fancier models don't save you.
-->

---

## Everything-as-code — and what every artifact shares

> everything that shapes the system — prompts, agents, evals, infra, docs, even slides —
> now has a plain-text form that lives in the repo.

- **plain text** — diffable, reviewable
- **version-controlled** — git is the system of record
- **machine-validatable** — linters, schemas, CI
- **composable** — one source, many outputs

<!-- notes:
[⏱ 0:32 | clock 4:14]
• Backdrop: everything-as-code. Everything shaping a system now has a plain-text form in the repo — prompts, agents, evals, infra, docs, even these slides.
• Four shared properties every time: plain text (diffable), version-controlled (git = source of truth), machine-validatable (linters, schemas, CI), composable (one source → many outputs).
• EaC names where the industry is heading — it doesn't tell you how to engineer it well. That's the rest of the talk.
-->

---

## Vibe coding: the honeymoon

- prompts produce working code in **seconds**
- demos feel like **magic**
- agents chain tools and "just figure it out"

<!-- notes:
[⏱ 0:24 | clock 4:38]
• Be fair — the honeymoon is real.
• Type a sentence → working code in seconds. First demo feels like magic. Agents chain tools and seem to just figure it out.
• For a prototype, fantastic. Trouble starts when the prototype tries to grow up.
-->

---

## Then the prototype tries to scale

- prompt chains are **fragile** — small wording shifts break behavior
- outputs are **unreviewable** — the diff hides intent, not just code
- there is **no contract** — what it *should* do is implicit
- regressions are **invisible** — no replay, no audit trail

the gap is not intelligence. it is **engineering discipline**.

<!-- notes:
[⏱ 0:34 | clock 5:12]
• Scale it, and four cracks appear.
• Fragile: tiny wording change breaks behaviour. Unreviewable: diff shows what changed, not why. No contract: intent lives in someone's head. Invisible regressions: nothing replays — you find it in prod.
• The gap from weekend demo to production isn't intelligence — it's engineering discipline. That's the whole thesis.
-->

---

## History rhymes: we've done this before

- **punch cards → digital storage** = the first code explosion
- the response was **software engineering**, not "type faster"
- **1968** — NATO asked *why does every big software project fail?* and coined the phrase
- **vibe coding → AI-everything** is the same meeting, one cycle later

<!-- notes:
[⏱ 0:30 | clock 5:42]
• This happened before, almost exactly.
• Punch cards → digital storage = the first code explosion. The response wasn't "write faster" — it was inventing software engineering: structure, reviews, testing, version control.
• 1968: NATO pulled together Europe's best programmers to ask why every large project fails — and coined "software engineering." A discipline, not a tool.
• Vibe coding → AI-everything is the same meeting, one cycle later. Again, the answer is engineering.
-->

---

<!-- _class: invert -->

## 2. Do the right thing — spec-as-code

> if you can't write down what "done" means, how will the AI know when to stop?

<!-- notes:
[⏱ 0:18 | clock 6:00 | PACE: aim ~6:00]
• Ch2: do the right thing.
• Defining question: if you can't write down what "done" means, how will the AI ever know when to stop?
• It's deciding, in writing, what correct looks like before you build. That written decision = the spec.
-->

---

## Spec-driven development, in one slide

- write the **spec first** — plain text, says what to build
- generate tests and CI gates **from** the spec
- code and agents serve the spec — not the reverse

<!-- notes:
[⏱ 0:32 | clock 6:32]
• Spec-driven development on one slide.
• 1) Write the spec first — plain text, states what to build. 2) Generate tests + CI gates *from* the spec, so contract and checks never drift. 3) Code and agents serve the spec, not the reverse.
• Like a recipe before you cook. The spec is the contract; the AI is just an implementation detail.
-->

---

## The architect / contractor analogy

you wouldn't hire a contractor and say *"vibe me a house."*

**spec-as-code is just giving the AI the blueprint.**

<!-- notes:
[⏱ 0:20 | clock 6:52 | ✂ optional — drop if running long]
• You'd never tell a contractor "vibe me a house" — you hand over blueprints and inspect against them.
• Vibe coding today = a brilliant, lightning-fast contractor with no blueprint at all.
• Spec-as-code isn't heavyweight process — it's finally handing the AI the blueprint.
-->

---

## But won't the specs explode too?

- a spec is **smaller** than the code it governs — intent, not implementation
- let AI **draft** the spec — a human **approves** it
- review **at the spec**, not across every generated line

<!-- notes:
[⏱ 0:30 | clock 7:22]
• Honest objection: if code is exploding, don't specs explode with it? Three answers.
• 1) A spec is far smaller — it's intent, not implementation. 2) Let AI draft it, a human approves — the leverage is in the approval, not the typing. 3) Key move: review at the spec, where one decision constrains thousands of lines.
• The spec is how a human stays in control of code they could never read.
-->

---

## Where OpenSpec fits

- turns specs into **versioned, executable** schemas
- changes are proposed, reviewed, archived **like code**
- each change ships plain markdown: `proposal`, `design`, `specs`, `tasks`
- the cli validates **structure and readiness**

<!-- notes:
[⏱ 0:28 | clock 7:50]
• OpenSpec (Fission AI) — the tool I reach for.
• Turns specs into versioned, executable schemas. Changes proposed / reviewed / archived exactly like code.
• Each change = a small markdown bundle (proposal, design, specs, tasks); the CLI validates structure, deps, and readiness.
• The spec stops being a wish — doing the right thing becomes enforceable.
-->

---

## The spec has teeth — this very deck

this deck is itself an OpenSpec change. its spec:

```markdown
### Requirement: Multi-format export scripts
The repository SHALL provide npm scripts that export the deck
to HTML, PDF, and PPTX, written under docs/marp/dist/.

#### Scenario: Aggregate export produces all formats
- WHEN a developer runs `npm run marp:all`
- THEN docs/marp/dist/ contains slide-deck.html,
       slide-deck.pdf, and slide-deck.pptx
```

a fail in this scenario is a fail in CI — not a surprise on stage.

<!-- notes:
[⏱ 0:40 | clock 8:30]
• Make it concrete — still inside "do the right thing." This very deck is an OpenSpec change.
• Requirement: the repo must export the deck to HTML, PDF, PPTX. Scenario underneath is testable: run the export → all three files appear.
• That scenario is wired into CI. Deck fails to export → build goes red → I find out in a PR, not on stage with a broken file.
• The spec doesn't just describe correctness — it enforces it.
-->

---

<!-- _class: invert -->

## 3. Do the thing right — the harness

> if the AI writes the code, who reviews the AI?

**spec-as-code builds the *right* thing. quality-as-code builds the thing *right*.**

<!-- notes:
[⏱ 0:20 | clock 8:50 | PACE: aim ~8:50]
• Ch3: do the thing right. Question: if the AI writes the code, who reviews the AI?
• Enforce the spec on every change, automatically, at AI volume. That layer = the harness.
• Spec builds the right thing; the harness builds the thing right. Direct answer to the code explosion: you can't review it all by hand, so the harness does.
-->

---

## The trapeze analogy

A trapeze artist flies because the safety net exists.

Remove the net and the artist stops attempting the risky move.

<!-- notes:
[⏱ 0:22 | clock 9:12 | ✂ optional — drop if running long]
• A trapeze artist attempts the spectacular move *because* there's a net. Take it away → they play safe, the show gets boring.
• The net = the harness: automated checks, tests, validation that make bold moves survivable.
• AI coding without a harness = the trick without the net — one miss breaks the demo, or harms a customer.
-->

---

## What a harness actually does

- **breaks** the goal into a structured plan
- **loops** the agent one task at a time
- **gives** each step a fresh, clean context
- **enforces** rules, retries, and exit conditions

The agent stays small. The harness keeps the goal.

<!-- notes:
[⏱ 0:34 | clock 9:46]
• What a harness actually does — four things.
• Breaks a large goal into a structured plan. Loops the agent one task at a time. Gives each step a fresh, clean context. Enforces rules, retries, exit conditions.
• Slogan: the agent stays small, the harness keeps the goal. Intelligence is rented; discipline is yours.
-->

---

## Harness + spec, together

- harness runs **spec validation** on every output
- adds schema checks, replay, and audit logs
- AI is fast; the harness is **slow, boring, correct**

<!-- notes:
[⏱ 0:28 | clock 10:14]
• The two halves click together.
• Harness runs spec validation on every output — the ch2 contract checked automatically, every time. Adds schema validation, deterministic replay, audit logs.
• Division of labour: AI = fast/creative; harness = slow, boring, correct; spec = what "valid" even means.
-->

---

## The net: hooks on every change

| hook                                  | what it catches                       |
| ------------------------------------- | ------------------------------------- |
| **format / lint / type / unit tests** | syntax, signatures, regressions       |
| **build / smoke**                     | the change compiles and boots         |
| **spec validation**                   | output violates the OpenSpec schema   |
| **policy / security**                 | secrets, unsafe deps, license issues  |
| **MARP all formats**                  | deck breaks in HTML, PDF, or PPTX     |

<!-- notes:
[⏱ 0:30 | clock 10:44]
• What's in the net — hooks on every change.
• Code health: format/lint, type checks, unit tests, build/smoke. Contract & artifacts: spec validation, policy/security, the MARP all-formats hook.
• Every "as code" artifact gets a hook — the deck included. A red hook doesn't ask a human; it feeds the failure straight back into the loop and the agent retries.
-->

---

## Adversarial AI quality gates

- **critic** — reviews the diff against the spec
- **red-team** — probes edge cases and injection
- **rubric grader** — scores clarity and traceability
- **layout cop** — fails the build if a slide overflows

<!-- notes:
[⏱ 0:28 | clock 11:12]
• Hooks catch mechanical failures; judgment failures need AI vs AI — adversarial gates.
• Critic reviews the diff against the spec. Red-team probes edge cases + prompt injection. Rubric grader scores clarity + traceability. Layout cop renders the deck, fails the build if a slide overflows.
• Don't trust any one reviewer — run several cheap, narrow ones in parallel with the hooks; all gates green before anything advances.
-->

---

## The agent loop, end to end

<!-- source of truth: diagrams/agent-loop.mmd (mermaid) and diagrams/agent-loop.svg (rendered) -->

![h:410 agent loop diagram](diagrams/agent-loop.svg)

<!-- notes:
[⏱ 0:26 | clock 11:38]
• The whole loop in one picture.
• Harness hands the agent one task + fresh context → agent produces a change → hooks + AI gates run. Green → advance. Red → failure feeds back, the agent retries. One small task at a time, until the spec is satisfied.
• Doing the thing right when the AI types — a disciplined loop, not a leap of faith.
-->

---

<!-- _class: invert -->

## 4. The right level of power

> the most powerful model is **not always** the right model.

the third phrase — and the answer to **shifting AI pricing**.

<!-- notes:
[⏱ 0:20 | clock 11:58 | PACE: aim ~12:00 — on track]
• Ch4 — the third phrase, new this year: the right level of power.
• Provocation: the most powerful model is NOT always the right model. Power = model capability × reasoning effort.
• This is the phrase that answers the pricing pressure we opened with.
-->

---

## Why power is now a first-class decision

- providers **reprice** models; cheap ones get retired
- "free" tiers **expire**; rate limits shift
- over-power wastes money; under-power wastes loops

<!-- notes:
[⏱ 0:30 | clock 12:28]
• Why its own chapter now, when nobody discussed it two years ago? The economics turned volatile.
• Providers reprice and deprecate the cheap workhorse you depend on. Free tiers expire, rate limits move.
• Two ways to fail: over-power (expensive model on a rename) burns money; under-power (cheap model on a hard call) yields garbage the harness rejects — wasting whole loops.
-->

---

## The power dial

| task type                         | level  | example                  |
| --------------------------------- | ------ | ------------------------ |
| mechanical — format, rename       | low    | small / fast model       |
| standard — implement a known task | medium | mid-tier model           |
| ambiguous — architecture, design  | high   | premium model + effort   |

<!-- notes:
[⏱ 0:34 | clock 13:02]
• Power is a dial, not a switch.
• Mechanical (format, rename, boilerplate) → low: small/fast/cheap is better — quicker iteration. Standard (a specced task) → medium, mid-tier. Ambiguous (architecture, real stakes) → high: premium model + high reasoning effort.
• Skill = read the task and choose the level on purpose, not "biggest model for everything."
-->

---

## Reading the dial — three signals

- **blast radius** — who breaks if this is wrong?
- **reversibility** — can I undo it cheaply?
- **ambiguity** — is the path obvious or open?

high on any one → **turn the power up**.

<!-- notes:
[⏱ 0:32 | clock 13:34]
• How to classify a task in the moment — three quick signals.
• Blast radius: who breaks if it's wrong — me, or every customer? Reversibility: undo cheaply, or a one-way door like a schema migration? Ambiguity: obvious path, or genuinely open?
• Score in ~5 seconds. Low on all three → keep power low. High on any one → turn it up. The heuristic that makes the dial usable.
-->

---

## The harness picks the power

- classify **up front** by the three signals
- cheap model **drafts**, premium model **reviews**
- a failed gate **escalates** power automatically

<!-- notes:
[⏱ 0:28 | clock 14:02 | ✂ optional — drop if running long]
• Where it connects: the ch3 harness is exactly where power routing lives.
• Up front: classify by blast radius, reversibility, ambiguity, pick a starting level — a risky task never starts underpowered. Everyday: cheap model drafts, premium only reviews. Gate fails → escalate power automatically + retry.
• Routing is just config — versioned, swappable. Provider reprices next month → change a line, not your architecture.
-->

---

## Does the answer fit the challenge?

| 2026 challenge        | the response                          |
| --------------------- | ------------------------------------- |
| explosion of code     | spec (right thing) + harness (right way) |
| can't review it all   | review at the spec; harness gates the rest |
| shifting AI pricing   | power dial + provider portability     |
| vendor lock-in        | everything-as-code, plain & swappable |

<!-- notes:
[⏱ 0:32 | clock 14:34]
• Check our work — does the solution match the problem?
• Code explosion → spec + harness. Can't review it all → review at the spec, the high-leverage artifact; harness gates the rest. Shifting pricing → power dial + portability across providers. Lock-in → EaC, plain & swappable.
• Three phrases, two pressures, every box ticked. The response fits the challenge.
-->

---

## Even this deck is code

even the deck ships through the same loop.

- slides as **plain markdown** — diffable, CI-friendly
- the theme is **one css file** — the brand lives in one place
- one source, **many outputs** — html, pdf, pptx, checked by the MARP hook

<!-- notes:
[⏱ 0:26 | clock 15:00 | PACE: aim ~15:00]
• Proof of the pudding: spec, harness, and the power dial produced this deck.
• Slides = plain markdown (diffable, CI-friendly). Theme = a single CSS file — the whole brand in one place; one change reskins every slide. One source → HTML, PDF, PPTX, checked by the MARP hook.
• The slides aren't an exception to the philosophy — they're an example of it.
-->

---

## The takeaway

**do the right thing** — write the spec.
**do the thing right** — run the harness.
**use the right level of power** — match model and effort to the job.

<!-- notes:
[⏱ 0:32 | clock 15:32]
• Everything in three lines.
• Do the right thing: write the spec → the AI can't drift from correct. Do the thing right: run the harness → every change checked at the speed AI produces them. Use the right level of power: match model + effort → stay fast, sane, solvent while providers change the rules.
• AI writes the lines; these three disciplines keep the architecture standing.
-->

---

## The on-ramp

- start with **one spec file**
- add **one automated check**
- pick the **right power** for the next task

<!-- notes:
[⏱ 0:26 | clock 15:58]
• Don't do it all at once — the on-ramp is tiny.
• Write one spec file for the next thing you build. Add one automated check around it. Next time you reach for an AI, pause two seconds and pick the right power (score blast radius, reversibility, ambiguity) instead of the biggest model.
• One spec, one check, one deliberate choice. Everything else compounds from there.
-->

---

## One last provoking question

> a year from now, when an AI writes 90% of your code —
> will the other 10% be the part that thinks, or the part that cleans up?

<!-- notes:
[⏱ 0:32 | clock 16:30]
• The question I can't stop thinking about: a year out, AI writes 90% of your code — what's your 10%?
• The part that thinks (specs, harness, deliberate choices about power), or the part that cleans up the mess the vibe left behind?
• Do the right thing, do the thing right, with the right level of power. That's how you stay in the first group. Thank you.
-->

---

## Learn more

 OpenSpec (Fission.AI): https://github.com/Fission-AI/OpenSpec
 GitHub spec kit: https://github.com/github/spec-kit
 Claude Code plan mode: https://docs.claude.com/en/docs/claude-code/common-workflows
 MARP: https://marp.app
 GitHub Copilot customization: https://docs.github.com/en/copilot/how-tos/configure-custom-instructions
 simple-git-hooks: https://github.com/toplenboren/simple-git-hooks

<!-- notes:
[⏱ 0:18 | clock 16:48 | photo pause adds ~10s]
• Screenshot slide — every link in one place: OpenSpec, GitHub spec kit, Claude Code plan mode, MARP, Copilot customization, simple-git-hooks.
• "Take a photo now — I'll pause for a second."
-->

---

<!-- Closing slide: faithful copy from PPTX. Replace assets/closing.png with exported slide image -->
<!-- _class: hero -->
![bg fit](questions.png)

<!-- notes:
[⏱ 0:16 | clock 17:04]
• That's the talk. Do the right thing, do the thing right, with the right level of power.
• Open for questions: what's the first thing you'll spec, check, or right-size when you get back to your repo?
-->
