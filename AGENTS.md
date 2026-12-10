# plugin

This public repository owns the screenRIG marketplace, the canonical skill
source, plugin metadata, and the generated bundle that contains the
`screenrig/cli` `main` CLI. It does not own the CLI source, Players, backend or
site. The npm `screenrig` package is the developer-shell distribution, never a
substitute for the bundled launcher in an agent workflow.

## Size

Every marketplace install clones the whole repository and copies one plugin
folder, so every file and byte counts. Each folder and the repository have a
budget. Add no file, dependency, asset or binary without a clear need. Before
each commit run `python3 scripts/validate-plugin.py --budget` (CI runs it too)
and put the before and after counts in the commit message. The limits live in
that script; raising them is the operator's decision.

## Plugin folders

Two generated folders carry the same skills and bundled CLI, and a third is
the Claude plugin directory's listing:

| Folder | Installed by |
|---|---|
| `plugins/screenrig` | Claude and Grok (`.claude-plugin/marketplace.json`); `.claude-plugin/plugin.json` carries the inline `mcpServers` |
| `plugins/screenrig-agents` | Codex (`.agents/plugins/marketplace.json`) and OpenClaw; the Codex, portable and OpenClaw manifests, `.mcp.json` and `assets/logo.png` |
| `plugins/screenrig-directory` | The Claude plugin directory (the folder submitted in its portal; no marketplace index lists it) |

The directory takes scripts, programs, hooks, local MCP servers, `allowed-tools`
and fields outside its lists only from organizations Anthropic has Verified, and
there is no way to ask for that. So `plugins/screenrig-directory` holds no CLI
and nothing that runs: one skill written for the remote MCP server
(`directory/skill.md` under the canonical skill's front matter),
`directory/README.md`, `LICENSE`, the Claude manifest without `mcpServers`,
`.mcp.json`, and no image or font. Its job is to be found: it names what the CLI
adds and tells the person they can install the full plugin themselves, and
never tells the agent to fetch, set up or run it. The directory's policy
allows web addresses, bare domains and emails only in that README, the license
and the manifest's link fields (so no `screenshots`), and refuses install
steps, shell, download and package manager commands, variables and settings or
agent file names anywhere else; the skill names docs pages for
`screenrig_docs_search` instead of linking them. Write no package manager
command there; link to the docs. `validate-plugin.py` (`check_directory_folder`)
holds the directory's file, field and wording rules. A change to what MCP can
or cannot do updates `directory/skill.md` and `directory/README.md`.

Codex would fall back to the Claude index without
`.agents/plugins/marketplace.json`, so that index exists. Grok has no index of
its own: it reads the Claude index, which keeps installs registered under
`plugins/screenrig` updating. The Claude plugin directory holds any image or
font a command, hook, script or manifest names, so the Claude folder holds no
image or font but the listing icon `.claude-plugin/icon.png` (the logo, named by
nothing), and no manifest but `.claude-plugin/plugin.json`, which names no icon
(`validate-plugin.py` fails on either). The directory takes that icon only at a
folder's first submit and refuses a later version carrying an image or font the
plugin does not need, so the directory folder holds none. Codex needs `./`-relative logo paths inside its folder, which is why
the logo lives in the agents folder.

## Sources and generation

- Canonical inputs: `skills/`, `directory/`, the root marketplace manifests and
  root public files. Plugin metadata, listing and review cases live in
  `scripts/build-plugin.py`, which generates every plugin folder and its
  manifests. Never edit `plugins/` by hand: change inputs and regenerate.
  Documentation-only change: `scripts/build-plugin.py --docs-only` (verify with
  `--docs-only --check`); it preserves the CLI, manifests and provenance.
- `components.lock.json` pins the CLI commit the plugin bundles (commit,
  filename, SHA-256). CI packs exactly that commit, requires it to be on
  `screenrig/cli` `main`, and fails unless rebuilding from it leaves `plugins/`
  unchanged; CI never commits. Nothing follows cli `main` by itself.
- Move the pin in a plugin commit: with sibling `../cli` at the cli commit to
  bundle, review `git log <pinned commit>..<new commit>` with its authors, run
  `scripts/build-plugin.py` (it packs the sibling and rewrites the lock and
  `plugins/`) and commit both. Bare `build-plugin.py` runs `npm run build` in
  the sibling cli, which cleans `dist/`; `--cli-artifact` avoids it.
- `release-version-files.json` inventories every version-bearing file in both
  folders; add new ones there when you generate them. `main` carries the
  released version and the workspace release stamps and tags it. CI neither
  versions nor tags; do not hand-edit versions.
- The launcher preflights Node.js 22.23.4+, 24.22.1+, or 26.12.1+ (excluding
  23.x and 25.x) and nothing else, prefers the package-relative
  `cli/dist/bin.js`, then the host's `*_PLUGIN_ROOT` variable (a source checkout
  sets `SCREENRIG_PLUGIN_ROOT`), never searches parent directories, adds no
  global npm resolution, and is silent on success (clean JSON on stdout, empty
  stderr).
- The bundled CLI is the minified `cli/dist/bin.js` and the flat `cli/dist/*.js`
  chunks it loads per command group, its `cli/assets/` files, `package.json`, the
  runtime lock and `THIRD_PARTY_NOTICES`: no source maps, `node_modules`, native
  modules or executables. The only image binaries are the PNGs rendered from
  `assets/logo.svg`: `plugins/screenrig-agents/assets/logo.png` and the Claude
  folder's listing icon.
- The Claude plugin directory reads at most 256 KiB of any script or document
  and holds a larger one for review; `validate-plugin.py --budget` fails on one.
  Nothing in the plugin may download and run code (the CLI fetches no renderer
  or other binary).
- The directory scan reads an environment dump, a credential variable, a bearer
  header example, download-and-execute and the word "pass" (the pass password
  manager) as red flags; `validate-plugin.py` holds the patterns. Scripts read
  each variable by literal name (`process.env.CLAUDE_PLUGIN_ROOT`), spawn
  children without an `env` option and set `process.env.SCREENRIG_INSTALL_SOURCE`
  before spawning; skills and docs word these without the phrases ("give",
  "supply", "bearer credential").

## Skill content

- `skills/screenrig/SKILL.md` is the operative skill: launcher, first-use state,
  task paths, errors and verification. CLI help and the public docs own command
  detail; keep the skill and `references/` to workflow and rules help text cannot
  carry. `README.md` addresses prospective users; neither defines API or billing
  behavior.
- Install is the plugin (Claude, Codex, Grok with `--trust` named). After install,
  `screenrig-plugin-freshness --bootstrap --json` verifies registration; agents
  call the CLI through its `--run`. Do not teach `npm i -g screenrig`, exporting
  `SR`, a token flag or a pasted bearer.
- Operational commands return JSON envelopes by default; `--human` is for manual
  text and never combines with `--json`. Keep explicit `--json` only for the
  freshness helper.
- The plugin declares the public backend MCP endpoint with host-managed OAuth,
  generated per platform in `build-plugin.py`. Bundle no MCP server code or
  credential helper.
- Keep the repository and skill text generic: no operator host paths, internal
  tooling names, private origins, tokens or account settings. Native platform
  names are not download or store claims. Add a demo URL only for a real
  recording.

## Checks

`scripts/test.py` holds every test. The public/reproducibility boundary is
`scripts/validate-plugin.py` and `scripts/check-public-repo.py`.

`validate-plugin.py` fails when a skill or reference writes, as code, a
`screenrig` command path missing from the bundled CLI's `help --all`, or an MCP
tool name missing from `scripts/mcp-tools.json`. That list is the backend's
public tool list, vendored by `contracts.toml` (`rig contracts sync plugin`; CI
runs `sha256sum --strict -c contracts.sha256`), so a missing or malformed list
fails. The check judges names only, not flags, arguments, prose or a path
written without its group (`update|pause` after "campaign").

```sh
python3 scripts/validate-plugin.py --budget
python3 scripts/check-public-repo.py
python3 scripts/build-plugin.py --check --cli-artifact <current-cli-tarball>
python3 scripts/validate-plugin.py --cli-artifact <current-cli-tarball>
python3 scripts/test.py
```

These gates do not prove marketplace installation or live API use.
