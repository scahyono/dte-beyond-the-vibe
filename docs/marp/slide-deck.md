---
marp: true
theme: delaware
size: 16:9
paginate: true
footer: "we commit. we deliver."
---

<script type="module">
  import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';
  document.querySelectorAll('pre > code.language-mermaid').forEach((el) => {
    const div = document.createElement('div');
    div.className = 'mermaid';
    div.textContent = el.textContent;
    el.parentElement.replaceWith(div);
  });
  mermaid.initialize({ startOnLoad: true });
</script>

<!-- _class: hero -->

# beyond the vibe

## architecting the everything-as-code (eac) future

a session for builders shipping ai-assisted systems into production
sessionize: https://sessionize.com/app/speaker/session/1140076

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

| artifact          | "as code" form                | tooling                      |
| ----------------- | ----------------------------- | ---------------------------- |
| documentation     | markdown                      | mkdocs, docusaurus           |
| diagrams          | text diagrams                 | mermaid, plantuml, d2        |
| presentations     | slide markdown                | **marp** (this deck)         |
| specs & behavior  | structured specs              | **openspec**, json schema    |
| prompts & agents  | prompt / agent files          | prompt repos, agent yamls    |

the "thinking" side: what humans *and* agents read to understand the system.

if it shapes the system, it now has an "as code" form.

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

> from fragile prompt chains → to reviewable, replayable behaviors.

sdd answers *what* the system must do. next, harness engineering answers *how the agent gets there*.

---

## the openspec change lifecycle

1. `openspec new change <name>` — scaffold the change
2. author `proposal.md`, `design.md`, `specs/**/*.md`, `tasks.md`
3. `openspec status` confirms apply-ready
4. implement against the spec; check off tasks
5. `openspec archive` moves the change into history

every step is plain markdown — humans and agents read the same source.

---

<!-- _class: invert -->

## 3. a minimal openspec example

---

## a spec for an assistant action

```yaml
name: agent-action
version: 0.1.0
description: a minimal openspec contract for an assistant tool call
inputs:
  - name: user_prompt
    type: string
    required: true
outputs:
  - name: action
    type: object
    properties:
      type: string         # "reply" | "tool_call" | "handoff"
      payload: object
constraints:
  - "action.type must be one of: reply, tool_call, handoff"
  - "tool_call payloads must include a tool name and arguments object"
```

---

## a scenario the spec enforces

```markdown
### Requirement: Tool calls are well-formed
The agent SHALL emit a structured `tool_call` payload for any
external action, including the tool name and arguments.

#### Scenario: Search tool invocation
- WHEN the user asks "find recent posts about eac"
- THEN action.type is "tool_call"
- AND payload.tool is "web_search"
- AND payload.arguments.query is a non-empty string
```

a fail in this scenario is a fail in ci — not a surprise in prod.

---

<!-- _class: invert -->

## 4. harness engineering

sdd defines the contract. the harness makes the agent honor it.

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

| layer                | scope                | answers                          |
| -------------------- | -------------------- | -------------------------------- |
| prompt engineering   | a single turn        | who is the agent, how does it speak |
| context engineering  | the active task      | what tools and data are in scope    |
| harness engineering  | the whole workflow   | what runs next, when do we stop     |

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

deterministic checks that fail fast on *mechanical* problems.

| hook                  | what it catches                              | tools                          |
| --------------------- | -------------------------------------------- | ------------------------------ |
| **format / lint**     | broken syntax, style drift                   | prettier, eslint, ruff, gofmt  |
| **type check**        | bad signatures, wrong shapes                 | tsc, mypy, pyright             |
| **unit tests**        | regressions on the touched module            | jest, pytest, go test          |
| **build / smoke**     | the change actually compiles and boots       | npm build, docker build        |

a red hook = the loop iterates again with the failure as feedback, not a merge.

---

## concrete: hooks the harness fires (2/2 — contract & artifacts)

after the code is healthy, validate that the change honors the *contract* and rebuilds every downstream artifact.

| hook                  | what it catches                              | tools                          |
| --------------------- | -------------------------------------------- | ------------------------------ |
| **spec validation**   | output violates the openspec schema          | openspec validate, ajv         |
| **policy / security** | secrets, unsafe deps, license issues         | gitleaks, semgrep, opa         |
| **diagrams as code**  | broken mermaid / plantuml sources            | mermaid-cli, plantuml          |
| **marp all formats**  | deck breaks in html, pdf, or pptx export     | `npm run marp:all`             |

every "as code" artifact gets a hook. the deck is no exception.

---

## hooks in practice: github actions on every pr

the harness does not have to be exotic — a ci pipeline is one.

- on every pull request, github actions runs the unit tests *and* deploys the web app to a preview slot
- i open the preview url, click around, and feel the change end-to-end
- only then do i approve the pr — ai-drafted or not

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

run in parallel with hooks. all gates green → advance.

---

## the agent loop, end to end

```mermaid
flowchart TD
    A[plan: json tasks] --> B[pick next task]
    B --> C[fresh context + prompt]
    C --> D[agent produces a diff]
    D --> E{hooks + ai gates<br/>all green?}
    E -- no --> F[retry with failure<br/>as feedback]
    F --> C
    E -- yes --> G[commit + mark task done]
    G --> H{more tasks?}
    H -- yes --> B
    H -- no --> I[done]
```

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
specs, harnesses, and slides — all as code.

---

<!-- _class: hero -->

## thank you

- openspec reference: [docs/openspec.md](../openspec.md)
- marp reference: [docs/marp.md](../marp.md)
- session: [sessionize.com/app/speaker/session/1140076](https://sessionize.com/app/speaker/session/1140076)

**we commit. we deliver.**
