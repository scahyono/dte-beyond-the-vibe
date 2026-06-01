**Install Node.js & OpenSpec (concise)**

Prerequisites

- Git and a code editor (VS Code recommended)

1) Install Node.js

- Requires Node.js 20.19.0 or higher. Use the official installers or your preferred version manager.
- Windows: download the installer from https://nodejs.org or use nvm-windows: https://github.com/coreybutler/nvm-windows
- macOS: `brew install node` or the official installer from https://nodejs.org
- Linux: use your distribution package manager or `nvm` (https://github.com/nvm-sh/nvm) to install `20.19.0+`

Verify installation:

```powershell
node -v
npm -v
npx -v
```

2) Using OpenSpec CLI (via `npx`)

- Run the OpenSpec tooling without installing globally using `npx`.
- Initialize a spec workspace:

```powershell
npx @fission-ai/openspec init
```

- Check available commands / help:

```powershell
npx @fission-ai/openspec --help
```

- Validate a spec (example):

```powershell
npx @fission-ai/openspec validate docs/openspec/example.openspec.yaml
```

3) Optional: install CLI globally

If you prefer a global install, use the published scoped package name:

```powershell
npm install -g @fission-ai/openspec@latest
```

Or use your package manager of choice (pnpm/yarn/bun) with the same package name.

4) Add helpful npm scripts to `package.json`

```json
"scripts": {
  "openspec:init": "npx openspec init",
  "openspec:help": "npx openspec --help",
  "openspec:validate": "npx openspec validate docs/openspec/example.openspec.yaml"
}
```


5) After init

- Commit generated spec files to Git for versioning.
- Run `npx @fission-ai/openspec --help` to explore features; integrate validation into CI by calling the CLI in your pipeline.

Additional notes

- Refresh agent guidance: run `openspec update` (or `npx @fission-ai/openspec update`) inside a project to regenerate AI guidance and slash commands.
- Telemetry: OpenSpec collects anonymous command+version usage. Opt-out by setting the environment variable:

  - PowerShell (Windows): `$env:OPENSPEC_TELEMETRY = '0'`
  - POSIX shells: `export OPENSPEC_TELEMETRY=0`

- Package managers: the CLI works with `pnpm`, `yarn`, `bun`, and `nix` — use the equivalent invocation for those tools if preferred.

- Model guidance (optional): upstream recommends high-reasoning models for best results; see upstream README for specifics.

Notes

- Exact CLI verbs may vary by OpenSpec distribution (Fission.AI). Use `--help` to discover available commands. The `npx` approach runs the published CLI without global installs.

If you selected GitHub Copilot during `npx openspec init`

- Some OpenSpec initializers offer editor/assistant integrations. Choosing "GitHub Copilot" typically means the init flow created small helper artifacts or suggested prompts to make Copilot-friendly suggestions for your specs (for example example prompts, README snippets, or metadata files). The exact artifacts vary by distribution.
- Recommended next steps:
  - Inspect the repo for any newly created files or folders (check the `docs/openspec/` folder and the project root).
  - Commit those files to Git so Copilot has context in the repo history.
  - Ensure the GitHub Copilot extension is enabled in VS Code and sign in if required.
  - Try a quick prompt in VS Code near a spec file to see Copilot suggestions (e.g., ask it to draft a validation test for your spec).
  - Continue to run `npx openspec validate <spec>` to verify automated checks still work.

