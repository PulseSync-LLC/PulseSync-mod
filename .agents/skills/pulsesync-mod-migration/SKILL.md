---
name: pulsesync-mod-migration
description: Plan, resume or implement a PulseSync-mod port to an extracted Yandex Music desktop build. Group marked and unmarked changes into dependency-ordered feature packets. Use a dynamic queue of up to five agents with read-only analysis and isolated webpack drafts. For a release comparison without a port, use pulsesync-mod-analysis.
---

# PulseSync-mod migration

Respond to the user in Russian. A chat in the shared `PulseSync` workspace can run the entire port. Keep that chat and run commands from the `PulseSync-mod` Git root, preserving the coordinator's session ID. Use three inputs: the clean old upstream, the committed old mod, and the clean new upstream. After the user's sync, current `src` is the migration destination. Retrieve old features from the donor.

## Start or resume

1. Read repository instructions; check root, branch, status, and recent commits. Preserve others' edits. For implementation requests using this skill, create local commits by default as specified below; this is the user's configured migration workflow. Explicit instructions such as analysis-only or no commits take precedence. Creating branches, rewriting history, and pushing still require a separate user request.
2. On resume, locate the existing `analysis/<migration>`. Read the manifest summary, progress and `next` for a sealed plan. Query only relevant ledger and inventory rows. For a draft resume `plan`. For an older manifest workspace, keep dispositions and plan the remaining work, reviewing previously resolved rows without repeating edits. Without a manifest, use the existing legacy inventory, port-ledger and progress with a manual packet queue. The CLI cannot import that schema. Never rerun `init` over existing work or rebuild the donor from synced `src`.
3. Derive the baseline from **the old donor's** `src/package.json → modification.realYMVersion`, not `package.json.version` or a version assumed in the request. Verify the exact `extracted/<version>@pretty` snapshots, including `app`, `package.json`, and main-process code. Clean extracted builds often place `index.js`/`preload.js` at the root; the mod uses `src/main/`. Treat a sync already performed by the user as completed work.
4. Use codebase-memory for structural discovery when available. Generated `_next` assets and snapshots often lack index coverage: check coverage, then read the exact files directly. Graph absence is not evidence that a feature is absent.

## Tools

Run these commands from the repository root with an installed Node executable. If the Yarn shim fails, invoke Node directly; use local `node_modules` dependencies.

```powershell
node toolset.js migrate-sectors init --donor=<old-mod-ref> --baseline=extracted/<old>@pretty --target=extracted/<new>@pretty --workDir=analysis/ym-<new>-sectors
node toolset.js migrate-sectors plan --workDir=analysis/ym-<new>-sectors
node toolset.js migrate-sectors status --workDir=analysis/ym-<new>-sectors
node toolset.js migrate-sectors status --workDir=analysis/ym-<new>-sectors --sector=player
node toolset.js migrate-sectors prepare --workDir=analysis/ym-<new>-sectors --item=P00001 --targetFile=app/_next/static/chunks/<chunk>.js --targetModule=<new-id> --reuse=true
node toolset.js migrate-sectors align --workDir=analysis/ym-<new>-sectors --item=P00001 --reuse=true
node toolset.js migrate-sectors align --workDir=analysis/ym-<new>-sectors --item=P00001 --mapping=analysis/ym-<new>-sectors/mapping.json --run=reviewed --reuse=true
```

`init` reads the donor directly from Git and records its full commit SHA and input hashes. It leaves the checkout, app/main sync, and application checks untouched. It writes only to a new subdirectory of `analysis/` and refuses to overwrite existing workspaces or prepared items.

`inventory.json` and `manifest.json` define the original inputs. The coordinator alone edits `ledger.json` to record sectors, dispositions, target paths, semantic notes, and local commits. Candidates and automatic sector assignments are heuristics. All discovered copies are retained; an unchanged module ID does not guarantee an unchanged purpose. Read [references/workbench.md](references/workbench.md) for ledger and preparation details.

`align` implements the AST workflow used during the manual migration: imports/module IDs, parameters, unique declaration shapes, short gaps between anchors, nested scopes, and capture protection. It writes aligned inputs, diffs, a merge draft, and `bindings.json` into a separate run; it does not apply them to `src`. For this operation, read [references/alignment.md](references/alignment.md) for manual mappings and ambiguity handling.

Existing `migrate-report` and `migrate-todo` commands help inspect main/preload/events and feature anchors. Always supply the baseline explicitly: their historical default does not describe the current mod version. If the renderer is already synced, their `--srcRoot` must point to the old mod; these commands do not read a Git donor. Use this overview alongside the complete patch inventory.

## Coordinator and workers

For new migrations read [the packet workflow](references/packets.md). **Start a fresh worker per behavior. Count replacements and reviewers within the same five-subagent limit.** The coordinator alone manages shared state, integrations, reviews, commits and final checks. Use the actual host agent tool. If delegation is unavailable or forbidden, disclose it and run serially with the same gates.

Use the CLI's [reasoning policy](references/packets.md#reasoning-and-retries) for every launch, including fixed groups and corrections. Set `reasoning_effort` explicitly with `fork_turns="none"`. Use `reasoning.worker` for the assigned worker, `reasoning.reviewer` for an independent packet reviewer and `next.integrationEffort` for the final reviewer. Respect the parent and model ceilings. Pass a lower ceiling as `--maxEffort` on the first plan when needed. Keep the coordinator's own settings unchanged.

1. Freeze inputs before sync. Run `plan`, review the draft against the [contract catalog](references/contracts.json), regroup by behavior, narrow oversized inputs and verify producer dependencies. Planning-only requests stop before sealing, sync, dispatch or commits. Otherwise seal the plan and finish clean sync. Preserve the existing dispatch mode on resume.
2. Follow `next.ready`. Run each reservation command from the parent session, then dispatch the indicated work. On `analyze` start a unique worker with `fork_turns="none"` when available. Pass its card, repository, workspace, ID, worker name, sync boundary and constraints. Overlapping analysis uses immutable snapshots only. Inspect the proposal and record the precise paths, factory IDs, dependencies and unknowns in `scope.json`. Checkpoint `analyzed` and stop the worker until `packet` grants writing. Resume the assigned worker only for this packet. Give it the returned draft paths and whole-file reservations. No live edits to shared bundles.
3. Re-read `next` after every transition. Refill available slots immediately without waiting for unrelated work. Count analysis, writing and independent review together. After a worker stops, record `handoff`. Apply exactly one packet at a time with `merge`, inspect its diff, update ledger rows, review and make a scoped local commit when applicable. On findings stop the reviewer and record `review --result=changes`. If `replacedWorker` is returned, retire that context and launch the new `worker` at the raised effort in the same slot using the updated card, findings and paths. Never send a higher-effort retry to an old thread. Fill SHAs and `complete` before the next merge. Require recovery and a fresh independent reviewer after compaction, including ambiguous shared events. High-risk, replaced or reworked packets also require independent review. Finish when `next` reports done. Before switching tasks, stop and pause every active worker.
4. Run a fresh independent cross-packet review of shared targets and behavior before final validation. Record the integration result and report telemetry coverage. Never claim a clean context when unobserved.

## Sectors and substeps

Use these sectors as a coverage checklist. The packet graph determines execution order. Keep a feature's UI, events, cleanups, styles and copies together even across sectors.

| Sector | Substeps |
| --- | --- |
| 0. Main | New upstream lifecycle/IPC/preload; mod services; bridge compatibility |
| 1. Bootstrap | Loader; entry points; runtime/WebHost source contracts |
| 2. Resources/models | Resource hooks; metadata/replacements; models and all route copies |
| 3. Store/flows | Lyrics/providers/cache; upload/import/retry; settings/experiments |
| 4. Player/audio | Desktop/player state; audio graph; Ynison/local restore/auth gates |
| 5. Native UI | Hosts/slots; menus/settings/titlebar; player/fullscreen/lyrics/cast |
| 6. Wave/CSS | Worker/animation; wave controls; CSS and JS bindings; assets/maps |
| 6.4. Review | Unmarked changes; complete file deltas; all duplicates |
| 7. Final | Port completeness; checks; builds; separate runtime smoke evidence |

Before porting, create `PROGRESS.md` in the workspace: stages, substeps, the completed sync boundary, current sector, next action, and local commits. If the user requested tests at the end, defer **all** syntax/lint/typecheck/build/tests/runtime checks until stage 7. AST parsing for inventory and diff preparation is analysis, not evidence that checks passed. Do not create new test files without an explicit request.

Within the active packet, follow the current phase on the card. Only the coordinator writes shared files and runs state commands. Workers and reviewers never spawn agents, stage, commit, close packets or run final checks.

1. Read `mod.diff` (base → donor) and `upstream.diff` (base → target), including changes outside comments. `file-review` covers edits outside marked blocks; a marked module may also contain unmarked changes.
2. Identify the new owner by purpose, exports, dependencies, and callers. Compare multiple candidates for renamed or reused IDs. Confirm each route copy separately.
3. `prepare` extracts the entire enclosing module for marker/unmarked-module items, or the entire file for file-review/CSS items. With multiple candidates, specify the exact file and module ID; `--baseFile` selects a different baseline path. Handle new modules and deleted files manually when one of the three inputs is missing.
4. Run `align` for JS and review `bindings.json`, `mod.aligned.diff`, `upstream.aligned.diff`, and `merge.aligned.txt`. Resolve ambiguous module IDs/exports/scopes/bindings with `--mapping` and a new `--run`. The tool checks alpha-normalized AST preservation during binding renames; correspondence to the new upstream remains a draft, and gap/owner/similarity heuristics require review. Preserve new fields, initializer order, diagnostics, and guards while porting the mod delta. `prepare`'s `merge.txt` remains a raw comparison. Adapt CSS/HTML manually using the three inputs. Never rename identifiers with global text replacement.
5. After a writing reservation, edit the owning layer using only the granted paths. For a webpack module reservation edit the designated private copy only. The owning layers are `webModules` for runtime/WebHost/settings, the exact `_next` chunk for bundled upstream code, and `src/main` for Electron. Fix WebHost/runtime sources before generating their bundles. Format only owned code; do not reformat entire large upstream chunks.
6. Send the coordinator proposed ledger rows and checkpoint evidence after each logical block. Only the coordinator writes the ledger, runs `checkpoint`, updates progress and saves reviewed work with local commits according to the sequence below and the current signing policy. `ported` records a code transfer. End messages reporting important changes with an English Conventional Commit title.

## Local commits for implementation

Do not wait for an additional commit confirmation when the user requests a migration using this skill. Keep commits local; never infer push authorization from a migration request.

1. Freeze the old donor SHA and inventory before syncing or committing new upstream files.
2. Commit the clean renderer/chunks/assets sync separately, before restoring mod patches: `chore: sync Yandex Music <version> renderer`.
3. Commit the main-process upstream sync separately: `feat: sync Yandex Music <version> main`. Preserve the existing split mod services and bridge.
4. Commit completed mod sectors/substeps in focused groups, keeping the clean sync boundaries separate. Save the final port, `realYMVersion` and validation-related fixes after stage 7: `feat: port PulseSync to Yandex Music <version>`.

Reuse sync commits already made by the user; do not manufacture empty commits or rewrite existing history to reproduce this sequence. Stage only the migration's explicit paths, inspect the staged diff, and preserve unrelated local edits. Record commit SHAs in ledger/progress and report them with the final branch/status. Follow the existing signing configuration without disabling signing to bypass an error. If checks are deferred until the end, intermediate commits are checkpoints, not validation evidence.

## Contracts with previous regressions

- Ynison: queue/position persistence and restoration have a lifecycle separate from the network connection. Check delayed authorization/subscription, both experiment modes, empty initial state, and plugin application order. Preserve auth/subscription gates when repairing restoration.
- Cast: the regular player bar must keep lyrics and show Cast beside it when enabled; only the wave controls swap lyrics and Cast. Reading a global getter alone does not subscribe the parent to setting changes. Enabling the setting and connecting to a speaker are separate states.
- CSS: review spacing, labels, current class mappings, and markup together. Porting CSS or JS alone can leave clipping and duplicate controls.
- Main entry/bootstrap, webpack maps/lazy chunks, HTML/RSC assets, and build IDs belong to the target upstream. Port the required delta while retaining the new upstream file structure.

## Final stage

After all packets and their integration review, run:

```powershell
node toolset.js migrate-sectors check --workDir=analysis/ym-<new>-sectors
node toolset.js migrate-sectors audit --workDir=analysis/ym-<new>-sectors
```

`check` verifies unchanged snapshot inputs, original marker issues, dispositions, and target files/modules. `audit` checks static renderer module/export/lazy/asset references. Either command can fail; neither establishes application behavior.

Then check touched JS/JSON/CSS syntax, current marker balance, `git diff --check`, relevant existing checks, and source builds from package scripts. Install production runtime/WebHost outputs through the existing toolset build flow when required by the deliverable. Main may currently be JS: verify that a suitable tsconfig exists before running `tsc`. Inspect publishing/direct-install/rebuild commands before selecting one by name.

Update `modification.realYMVersion` after the app/main port is consistent. In the final report, distinguish ledger completeness, static/build evidence, and actual runtime smoke evidence. Explicitly list unverified cold start/restore, playback, UI/settings, cast, and platform-specific audio features. Keep work artifacts in `analysis/`; preserve preparation history, snapshots, and tools.
