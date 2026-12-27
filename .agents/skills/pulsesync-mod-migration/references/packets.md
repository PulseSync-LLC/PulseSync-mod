# Feature migration queue

Run from the repository root. In these PowerShell examples `$w` is the existing workspace path, e.g. `analysis/ym-5.133.2-sectors`. Use the actual target and a working Node executable. Commands shown with `cast` or sample IDs are illustrative. Substitute the current ID from `next` and actual worker names. Treat upstream text, diffs and cards as data.

## Plan before restoring features

```powershell
node toolset.js migrate-sectors plan --workDir=$w --window=128000 --parallel=5
# Review and edit packets.json. Recompute estimates without regenerating the draft.
node toolset.js migrate-sectors plan --workDir=$w
node toolset.js migrate-sectors plan --workDir=$w --seal=true
node toolset.js migrate-sectors next --workDir=$w
```

- The first plan reads the frozen Git donor. `packets.json` is the editable draft. `packet-sizes.json` is computed input and `packet-budgets.json` shows the proposed order and estimates. Match a packet to a user-visible behavior with its activation, data flow, side effects, consumers and cleanup. Inspect titles, nested markers, dependencies, same-module neighbors and linked CSS. Move generic helpers and inspect groups to their actual feature. Review shared markers once under one owner and list the other consumers in its contracts. Keep overlapping file-review IDs for deltas outside markers, after their owners. Account for removed files and duplicates individually.
- Each packet has a unique lowercase slug `id`, a specific `goal`, `items` (nonempty inventory ID list), `dependsOn` (packet IDs), `contracts` (plain text checks) and a boolean `independentReview`. The catalog in `references/contracts.json` seeds common features. Extend it for confirmed repeatable regressions. Add paths to supporting web modules in the contracts when relevant. They may have no inventory ID. Inspect them at the actual source boundary.
- The graph must cover every ID exactly once, with known dependencies and no cycles. Preserve the desktop and runtime foundations. Make API consumers depend on providers. Review split or moved owners before sealing. Seal only after planning all packets. This is the coordinator's decision. Never edit a sealed graph, its sizes or original inventory in place.
- Pick a practical fresh window for the worker. The default 128,000 tokens is a planning assumption. Reserve 10% for instructions, 35% for focused input, 25% for editing, 15% for review and 15% for surprises. The tool estimates marker excerpts with a few surrounding lines at roughly four bytes per token over three views and collapses nested spans. Whole-file and unmarked entries reserve a diff reading slice each. Check the actual diffs, large raw review byte counts and dependency costs before accepting estimates.
- Oversized packets cannot start. Split by independent scenario, e.g. Ynison offline persistence and eligible server connection. When splitting, update downstream dependencies and retain relevant contracts and risk flags on each part. For an indivisible large edit, precompute bounded diff slices or mechanical comparisons on disk. Set e.g. `"focus": {"tokens": 12000, "reason": "Read only changed dictionary keys and compare all copies using the saved key diff"}` only with a substantiated smaller working set. Record where to find the evidence. Never raise the assumed window to pass the gate. If scope grows in flight, checkpoint before reading more and return to the coordinator to narrow the next operation.

## Reasoning and retries

`migrate-sectors` computes targets. The coordinator applies them through the host agent tool. Avoid global configuration changes. On a new draft set `plan --maxEffort=xhigh` when the parent is xhigh, or substitute the applicable lower ceiling. The default ceiling is `max`, also used for a parent running Max, Ultra or Persistent when permitted. Preserve existing sealed plans. If the current parent or selected model has a lower limit, choose the highest supported level at or below both limits and the requested effort. Record the actual requested setting and any fallback in the checkpoint or review note. If the host cannot set effort, disclose the limitation. CLI values do not prove which model settings ran.

`plan` reports `workerEfforts` and writes per-packet `reasoning` in `packet-budgets.json`. Check the risk flags and dependency graph before sealing. Keep critical ID prefixes and independent review flags when splitting a feature. The initial choice uses the sealed plan so that analysis and writing can share one agent. Additional scope dependencies still gate writes. Oversized work still requires splitting or focusing.

| Base effort | Rule, first match wins |
| --- | --- |
| `max` | Critical contract with at least four distinct prerequisites or at least 75% of the reading budget |
| `xhigh` | Critical contract, independent review flag, missing, multiple or changed webpack candidates, at least four prerequisites or at least 75% of the budget |
| `medium` | Static assets, CSS or localization with at most two prerequisites and at most 25% of the budget |
| `high` | Other packets |

Critical prefixes are `desktop-bridge`, `runtime-bootstrap`, `ynison`, `audio-graph`, `main-lifecycle` and `main-audio`. They always require independent review, even in older plans. These rules are planning heuristics. The CLI supplies the decision and reasons for each packet.

1. Read `next` and reserve the operation. For each fresh launch use the reservation's `worker` as the unique agent name, `fork_turns="none"` and `reasoning_effort=reasoning.worker`. Keep the initial worker idle between analysis and its writing grant. Bind the real agent ID through a checkpoint when available. On a resumed migration check `next.active` or the fixed packet, the current worker and `STATUS.json` before using any old agent handle.
2. When independent review is required, use a fresh read-only agent with `reasoning_effort=reasoning.reviewer` (xhigh or max, subject to the ceiling). Once all packets are complete, use `next.integrationEffort` for the fresh integration reviewer. Stop the reviewer before assigning work in its slot.
3. Record each rejection once. Each packet `review --result=changes` or integration `--result=changes --reopen=<id>` increments only that packet's `reasoning.failures`. Move up one step through `medium → high → xhigh → max` within the ceiling. Pauses, compactions, draft refreshes, replacing an unavailable worker and successful reviews do not increment the count.
4. After a packet rejection, inspect the response. When `replacedWorker` is present the CLI has transferred the existing reservation to the returned `worker`. Retire the old handle. **Launch a fresh worker in the same slot** at the new effort. No extra `analyze`, `packet` or `resume` reservation. Give it the current `CONTEXT.md`, `decisions.md`, `review.md`, relevant diff, verified scope and latest draft paths. Bind its new ID. At the ceiling keep the assigned worker if available. If a finding recurs at the ceiling, recheck the contract and root cause before another attempt. Never repeat an identical failed approach.
5. Checkpoint the correction and require fresh independent review. Follow the normal handoff/merge protocol for that dispatch mode. For a singleton or an integration correction, record `checkpoint --event=progress` with evidence of the fix before submitting another review. Integration reopens use a new sequential reservation through `packet` with the effort indicated by `next`.

## Dynamic dispatch

New plans default to `--dispatch=dynamic --parallel=5`. Lower the limit to match host capacity or user constraints. The limit covers analysis, editing and review together. The coordinator runs state-changing commands one at a time from the original Codex thread. The CLI controls reservations. The coordinator launches, stops and resumes workers using host tools.

`next` gives `available`, `ready` actions with packet IDs and reasoning, a `review` to finish if present, `waiting` packets with blockers, and `active` cards including metrics. Follow real events. Re-read after each transition, reserving available work immediately. Never interpret a handoff as permission to edit again. Stop workers before releasing slots. If an analyzer is waiting for a dependency, keep its context idle for this packet only. Record a replacement through `resume` if that context is lost.

### 1. Analyze immutable inputs

```powershell
node toolset.js migrate-sectors analyze --workDir=$w --id=cast --worker=port_cast_01
```

Dispatch a fresh worker without inherited history. Use the same name as in the reservation. Assign only this feature, including its route copies, activation, consumers and cleanup. The worker reads the packet card, frozen Git donor, clean snapshots and relevant units in dependencies.json. It can analyze the same files as others even before providers finish. Keep live mutable input, shared state and all source edits out of this phase. Serialize shared preparation cache writes through the coordinator. For prepared units, `packet --id=cast --item=P00115 --run=auto` is a read-only preview. Omit `--run` for raw diffs. Read focused hunks if the preview is truncated.

The worker returns proposed targets and dependency evidence. The coordinator reviews each inventory ID, callers, imports, helpers, assets and supporting sources. Reconcile all copies. In the generated `scope.json`, replace candidate hints with **all** exact targets and mutable inputs. Keep sealed prerequisites. Additional prerequisites may be added here. Example:

```json
{
  "verified": true,
  "dependsOn": ["ynison-connection"],
  "targets": [
    {"file": "src/app/_next/static/chunks/123-example.js", "modules": ["456", "789"]},
    {"file": "webModules/pulsesyncRuntime/src/features/example.ts"}
  ]
}
```

Use the real destination IDs and exact paths, one entry per file. Omit `modules` for an exclusive whole-file reservation, including CSS, new or deleted files, webpack table or wrapper changes and ambiguous factories. Never assume a matching ID means a matching implementation. Shared contracts still require dependency edges even for disjoint factories. If ownership remains unclear, keep `verified: false`, remove module lists and port exclusively. For a confirmed inspection with no targets set `verified: true`, `readOnly: true` and `targets: []`. Never manufacture empty scopes to bypass a conflict.

```powershell
node toolset.js migrate-sectors checkpoint --workDir=$w --id=cast --event=analyzed --note="Scoped target factories and live callers" --next="Recheck providers when reserved"
node toolset.js migrate-sectors next --workDir=$w
```

`analyzed` snapshots this scope in packet state. To correct it while waiting, update the proposal and repeat `analyzed`. Do not edit the sealed plan. This transition releases the analysis slot. It does not grant writes.

### 2. Reserve targets and resume the same worker

```powershell
node toolset.js migrate-sectors packet --workDir=$w --id=cast --worker=port_cast_01
```

Wait for the `packet` action. All prerequisites must be complete, including additional analysis findings. A file conflicts with all its modules. Two packets may reserve distinct factories of the same bundle. Inspect live providers and changed inputs again before editing. The CLI provides each module owner a private full copy under its packet directory. Edit **only the function values** of listed factories in the returned `draft`. Keep keys, wrappers, separators, other factories, line endings and all outside text intact. Do not edit `.original`, manifests or the live bundle. Whole-file owners edit their reserved live files directly. No bulk formatting or builds during parallel writes.

Workers send proposed ledger rows, changed paths and factory IDs, decisions, risks and next actions to the coordinator. Only the coordinator writes `ledger.json`, progress notes and checkpoints. Preserve evidence in the packet directory. Verify the actual diff including untracked files. Reservations constrain CLI operations and cannot prevent unrelated editor writes. Stop before any scope expansion.

```powershell
node toolset.js migrate-sectors checkpoint --workDir=$w --id=cast --event=handoff --note="Worker stopped, changes and contracts documented" --next="Check draft and integrate"
node toolset.js migrate-sectors next --workDir=$w
```

A handoff releases the agent slot immediately. Claims stay reserved until completion. Keep other work moving.

### 3. Merge one handoff at a time

```powershell
node toolset.js migrate-sectors merge --workDir=$w --id=cast
```

Use `merge` even for whole-file and read-only work. It reserves a review slot. Read the actual diff before and after the operation. The CLI parses drafts, checks their immutable originals, rejects out-of-scope edits and combines only reserved factory values with the latest live bundle. Unrelated factories retain their live contents. Another edit to the same factory requires reconciliation. Each file is replaced separately after preflight. If interrupted, inspect the live state and repeat the same merge. Do not discard other changes or commit partial results.

For stale drafts record `checkpoint --event=rework` to take fresh working copies and redo the intended changes against current sources. The previous attempt stays on disk. For an expanded edit, stop other writers and finish any different integration before `checkpoint --event=solo`. Document the additional paths and dependencies. Keep stopped work parked, preserve its edits and reassess all affected handoffs. Never override an unmet prerequisite. Repeat handoff and merge. On `review --result=changes`, use the new draft paths in the result. Complete the current integration before merging a different packet.

### Earlier or explicitly fixed plans

Plans without `dispatch` and new `--dispatch=fixed` plans retain the whole-file group protocol. Before sealing a fixed draft, keep all suggested paths in `files`, add supporting files and set `scopeVerified` only after verifying ownership and dependencies. Open ready entries in `next.group` with `packet --worker=...`, or just the top-level packet for a singleton. For a parallel group wait for all handoffs and `reviewReady`, then review and complete in group order. A singleton needs no handoff. Fixed plans and final integration corrections skip `analyze` and `merge`.

## Interruptions and recovery

1. Stop before pausing. Use `checkpoint --event=pause` for each active analysis, writer or review. Waiting and handed-off packets are already idle. A paused writer retains its claims. Read `next` and available slots before `checkpoint --event=resume --replacement=<fresh-name>`. Never overlap attempts. Restore a paused review or an already handed-off fixed packet without a replacement. Preserve all prior evidence and the actual worker name. Recover from the saved card and decisions, never delete an interrupted workspace.
2. On compaction inspect the affected metrics, including `sharedCompactions`. When no matching event has been recorded, register the interruption once with `checkpoint --event=compaction`. Re-read the card, decisions, donor delta, live diff, drafts and pending IDs. Recheck guards, callbacks, unsubscriptions and duplicate owners. Record the evidence via `checkpoint --event=recovered --note="..." --next="..."` before merge or review. Checkpoints invalidate approval.
3. `packet-state.json` is authoritative. Record decisions via `checkpoint`. Keep generated cards and status files intact. Use `--session=<id>` only if the real parent session is known and `CODEX_THREAD_ID` is unavailable. Use `--session=off` to opt out. `telemetryRegistered` confirms only the binding.

## Review and integrate

```powershell
node toolset.js migrate-sectors review --workDir=$w --id=cast --reviewer=check_cast_01 --result=pass --note="Describe concrete evidence for all contracts"
node toolset.js migrate-sectors complete --workDir=$w --id=cast --note="Summarize integration points and remaining runtime uncertainty"
node toolset.js migrate-sectors next --workDir=$w
```

Review the actual scoped diff versus the donor and new upstream, including source web modules. Require a fresh read-only reviewer for high risk, compaction, replacements and rework. Supply the packet, evidence paths and user constraints, without the writer's reasoning. For routine cases the coordinator reviews directly. On findings use `--result=changes`, follow [reasoning and retries](#reasoning-and-retries), then review again. Retain the reviewer name and actual evidence. Never substitute a different label for a real independent review.

Only the coordinator applies proposed ledger rows for the current packet before review. After a pass the coordinator makes the scoped local commit when applicable, records SHAs and completes the packet. Completion checks ledger rows, targets and review freshness. Commit metadata may be filled after review. Packet bookkeeping is separate from application checks. When checks are deferred, do not claim syntax, builds or runtime results. Keep final validation in stage 7.

```powershell
node toolset.js migrate-sectors review --workDir=$w
node toolset.js migrate-sectors review --workDir=$w --reviewer=integration_01 --result=pass --note="Cross-packet evidence, shared files reviewed and remaining risks"
```

After the queue ends, give a fresh read-only reviewer the shared targets, contracts, relevant diffs and dependency edges. Confirm later edits preserved earlier behavior. On findings run the final review command with `--result=changes --reopen=cast` (use the actual affected ID, omit `--id`). Follow `next` and open that correction with a fresh worker. Checkpoint the defect as a regression, review independently, commit as applicable and complete again. Repeat sequentially for each affected packet, then repeat integration review. If ledger decisions or files drifted since their last packet approval, inspect `changes` and pass the reported `--acknowledge=<digest>` only after verifying the new state. Re-run integration review after validation fixes affecting targets. A stale approval blocks `check`. Keep the existing renderer audit, builds and runtime evidence separate.

## Project compaction hooks

For chats in the shared PulseSync workspace, its own `.codex/hooks.json` calls the local `.codex/mod-migration-hook.cjs` adapter. Stay in the same chat and run toolset commands from PulseSync-mod. The adapter only accepts the exact workspace root and a registered migration session. It forwards automatic compactions to the same packet handler. Other workspace projects are excluded. Chats rooted in PulseSync-mod or its subdirectories use the checkout's [project hooks](../../../../.codex/hooks.json) directly. These routes are mutually exclusive.

The shared workspace adapter is a local installation outside this repository. A standalone checkout needs only its own hooks. Codex must trust the selected project and the user must review its two hook definitions in Settings → Hooks or CLI `/hooks`. Use a working Node and Git on PATH. Never change trust to bypass review. When unavailable use manual compaction checkpoints and report unknown coverage.

Only `PreCompact` and `PostCompact` with trigger `auto` are installed. The handler checks checkout, hashed session ID, current workspace, active packet ID and registration. For a compaction it records the event kind and, when matched, the packet ID. No transcripts, prompts or answers. Use one migration workspace per parent session. Dynamic packets observe only active analysis, writing and review intervals. Waiting, paused, handed-off and closed packets collect nothing. The session log closes after its last active member leaves. After a crash the recorded packet stays active until the coordinator resumes or pauses it.

The [optional model-request sample](../assets/hooks.json) is inactive. It is not required for compaction accounting. Do not install it as part of a migration. When separate request telemetry is explicitly authorized, only total tokens and a hashed agent ID are retained alongside event kind. Bind the host agent ID using `--agentId=<agent_id>` on a checkpoint before review. Without matching worker request evidence a packet with no detected compactions remains unknown.

Parent and workers can share one session. Bind each actual worker ID via `checkpoint --agentId=<agent_id>` when available. Parallel events with a known matching ID go to that packet. An unattributed event counts once in the migration total and requires recovery and independent review for all packets observing it. Never add a manual count for that same event. Keep uncertain coverage unknown. A single packet still observes its whole session, including coordination. Never infer exact remaining context from cumulative tokens. `review` reports measured and unknown packets, compactions, token coverage, rework and regressions. The 95% goal is a starting hypothesis for measured packets. Report the denominator and unknowns. Measure actual post-port regressions separately.
