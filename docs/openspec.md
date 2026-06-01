**OpenSpec (concise knowledge)**

What is OpenSpec?

OpenSpec is a spec-first approach for describing agent behaviors, inputs, outputs, and validation rules as versioned, executable schemas. In an Everything‑as‑Code (EaC) workflow, OpenSpec turns informal prompts and brittle chains into auditable, machine-checkable artifacts.

Key concepts

- Spec: a single source of truth describing inputs, outputs, types, constraints, and example traces.
- Versioning: specs are stored in VCS so changes are auditable and can be gated by PRs and CI.
- Validation rules: executable assertions (schema checks, invariants) that the agent output must satisfy.
- Examples & fixtures: concrete input/output pairs used for tests and deterministic replay.

Why use OpenSpec for Spec‑Driven Development (SDD)?

- Improves reviewability: reviewers read specs instead of raw prompts.
- Enables automated testing: specs generate validators and test cases for CI.
- Reduces drift: versioned specs prevent silent changes to agent contracts.
- Supports harness engineering: lightweight harnesses run specs against live/simulated outputs.

How to apply in your repo

- Keep specs under `docs/openspec/` and version them with the talk materials.
- Pair each spec with at least one example fixture and a CI validation step.
- Build a harness that: 1) sends prompts to the agent, 2) validates responses against the spec, 3) records deterministic traces and audit logs.

Minimal example

See `docs/openspec/example.openspec.yaml` for a starter schema that describes an `action` payload, allowed types, and a simple example.

Best practices (short)

- Small, focused specs that describe a single behavior or contract.
- Use examples liberally—examples are executable tests.
- Assert strict types for critical fields; allow flexible payloads where necessary.
- Run spec validation in PRs and nightly CI to catch regression in agent outputs.

Tooling & further reading

- Fission.AI / OpenSpec tooling provides validators, SDKs, and runtimes to execute specs — consult vendor docs for CLI/SDK usage.
- Integrate with your existing test runners (e.g., node/python) to include spec checks.

Notes

This document is intentionally concise; expand sections into how‑to guides or CI workflows as needed.
