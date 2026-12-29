# Taskbar thumbnail integration plan

**Goal** — Use the local PulseSync npm build with the mod's existing Sharp transitions on Windows x64.

**Architecture** — The mod owns artwork, transitions and playback state. One TaskbarThumbnail controller owns DWM hooks and the per-window bitmap. The Windows build signs the unpacked prebuild. The mod retains its high-resolution timer and full-window Peek in `native/taskbarSupport/`.

**Tech stack** — Yarn 4, Node 24, Electron 38, Sharp, ASAR, Rust Node-API.

**Spec** — [Public API and supported platforms](../../../../PulseSync-Electron-Taskbar-Thumbnail/README.md) and the existing mod's player-state contract.

## Global constraints

Keep unrelated work intact. Use existing checks and an isolated Electron preview with local artwork. Leave the installed player and its profile alone. Do not publish.

## Review focus

Check the first size request, repeated DWM requests, size changes during an animation, no track or window close, and a stale native binary in an existing checkout.

### 1. Install the local package

- [x] Compare the matching 5.133.2 distribution and pack the sibling module into `src/vendor/`.
- [x] Add the archive to `src/package.json` and refresh `src/yarn.lock` with Yarn. Verify an immutable install.

### 2. Connect the existing renderer

- [x] Measure the current `src/main/lib/taskBarExtension/taskBarExtension.js` transitions and wire its raw RGBA frames to `setRaw`. Use `setImage` for fallback.
- [x] Check timing, repeated requests, resize, reset and teardown using the same player-state sequence in isolated Electron.

### 3. Package and verify

- [x] Retire the duplicate native implementation, update build discovery, Yarn workspace metadata, ASAR unpacking and the Windows signing targets.
- [x] Run syntax checks and the existing release checks. Inspect the output of the mod packer and replay transitions from its ASAR.

## Local validation

On Windows x64, Electron 38.2.2 ran the mod's taskbar extension with local artwork and scripted playback states in an isolated window. A worker sent size requests to the actual Electron window. The packaged run used the mod's minifier and ASAR packer, with Sharp and the thumbnail prebuild unpacked.

Eight alternating forward/backward transitions produced 144 matching RGBA frames at 192 × 108. Each row shows the median across these transitions or their frames. Submission cost measures the synchronous call only.

| Build | Transition | Frame interval | p95 interval | Raw submission |
| --- | ---: | ---: | ---: | ---: |
| Original | 300.85 ms | 16.62 ms | 17.38 ms | 0.301 ms |
| Local package, standard JS timers | 306.96 ms | 15.66 ms | 30.30 ms | 0.318 ms |
| Local package, mod timer, minified ASAR | 300.69 ms | 16.58 ms | 17.06 ms | 0.245 ms |

The same session exercised pause/resume, repeat, adjacent cover changes, rapid skips, resizing to 128 × 72, composition reset, custom preview off/on, Peek, window close and reopen. A separate run exercised static image fallback. These measurements cover frames delivered to the package. Physical hover, live account playback and release signing were outside this run.

## Live playback on Windows x64, 2026-12-29

With the user's approval, Electron 38.2.2 ran the full local build of Yandex Music 5.133.2 with PulseSync 2.3.5 and the regular player profile. The installed player was closed and its files stayed unchanged. The development file watcher reported `ENOENT` inside `app.asar`, so the interactive run used the same build extracted to a directory. The process loaded Sharp, `taskbar_support.node` and `taskbar_thumbnail.node` from `@pulsesync/electron-taskbar-thumbnail@0.1.0`.

Playback continued after switching forward and back in the player. Hovering over the taskbar icon triggered a 200 × 109 thumbnail request. The user observed smooth cover changes. The main process logged seven forward transitions and one backward transition for the eight corresponding thumbnail button clicks. Each transition had a configured duration of 300 ms. The taskbar extension logged no warnings or errors during this sample.

| Thumbnail button | Clicks | Time from button handler to animation start, ms |
| --- | ---: | --- |
| Next | 7 | 25, 17, 17, 17, 26, 19, 19 |
| Previous | 1 | 16 |

The mean delay was 19.5 ms. The timestamps measure the interval between the button handler log and the matching animation start log. They exclude the time to render the first frame and display it through DWM. This run did not measure displayed frame rate.

## Mode switching and alignment on Windows build 26300

The settings UI switched from `tab` to `direct` and back in the same window. In `direct` the user saw the cover in Alt+Tab. In `tab` the user saw the player in Peek and Alt+Tab. The selected mode survived a restart.

With seven native buttons, the 216 px card placed a 200 px bitmap at x = 12. Returning 192 × 109 for the 200 × 109 request left 12 px on both sides. A player screenshot confirmed this placement after a mode switch. The native Pause button remained centered at x = 112 instead of x = 108. Hiding the button backgrounds did not change toolbar placement. Keep the workaround scoped to the measured layout. Other sizes and the five-button layout keep the requested width.

On one launch the renderer stopped responding to clicks while an FFmpeg toast was visible, before the first thumbnail draw. The main process still logged button clicks. The cause was not established. On relaunch the same build handled settings changes, playback and a Next command from the thumbnail with a 300 ms transition.
