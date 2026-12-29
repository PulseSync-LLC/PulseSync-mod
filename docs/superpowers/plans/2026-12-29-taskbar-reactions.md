# Taskbar reactions implementation plan

> **For agentic workers** — Use superpowers:executing-plans for the dependent steps below.

**Goal** — Port the four Living Cover reactions to the Windows thumbnail in PulseSync-mod.

**Architecture** — The main process observes the existing player snapshot. The thumbnail scheduler owns cancellation and frame deadlines. Sharp composes the covers and hands RGBA to the existing controller.

**Tech stack** — CommonJS, Sharp, Electron, @pulsesync/electron-taskbar-thumbnail 0.1.1.

**Spec** — Local reference in `builds/taskbar-reactions-demo/index.html`, mode 1.

## Global constraints

Only local, offline validation using real cached artwork. Preserve the account, installed player, tests and dependencies. No commit, push or publication.

## Review focus

- Loading a previously rated item and repeated reports must be silent.
- Rapid toggles replace the previous effect without stale frames.
- A cleared dislike must not skip the next item.
- Paused and repeat-one tracks must retain the correct geometry and rating.
- A 200 × 109 frame with the seven-button inset must retain eight transparent columns.

## 1. Render the four reactions

- [x] In `src/main/lib/taskBarExtension/thumbnailDrawner.js`, reserve six pixels of height at 109 px, scale proportionally and keep the side positions stable. Reuse prepared covers and transform only the affected layer.
- [x] Port the single bright pulse (1050 ms), contraction (340 ms), desaturating shake and drop (200 + 300 ms) and colour recovery (400 ms). Support a stationary disliked track if playback stays on it.
- [x] Check syntax with `node --check` and inspect actual frames for corner clipping, alignment, colour and stable endpoints.

## 2. Integrate with playback

- [x] In `src/main/lib/taskBarExtension/taskBarExtension.js`, compare known ratings on the same ID. Include visible rating state in cache keys and honor the existing animation deadline, window lifecycle and cancellation token.
- [x] Share like and dislike handlers across both toolbar orders. Guard the delayed forward action against undo, navigation and teardown.
- [x] Exercise the actual module locally with cached covers and offline player events. Inspect raw output and the four resulting animations, run the existing playback checks, scoped Oxfmt and `git diff --check`.
