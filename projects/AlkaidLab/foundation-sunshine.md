# AlkaidLab/foundation-sunshine

Foundation Sunshine is a fork of Sunshine, a self-hosted game-streaming host for Moonlight. It provides a Web UI to configure the host and manage the applications available to stream.

- Upstream: [AlkaidLab/foundation-sunshine](https://github.com/AlkaidLab/foundation-sunshine)
- Contribution fork: [johnjheejin/foundation-sunshine](https://github.com/johnjheejin/foundation-sunshine)
- Current PR status: [Contribution history](../../history/README.md)

The [December 23 prerelease](https://github.com/AlkaidLab/foundation-sunshine/releases/tag/v2026.1223.62735.%E6%9D%82%E9%B1%BC) credits both the minimum FPS tooltip (#1763) and the DualSense option (#1757). This is prerelease evidence, not a stable release or device test.

## Zero log size limit

[PR #1777](https://github.com/AlkaidLab/foundation-sunshine/pull/1777) keeps a zero log size limit visible in the row and edit button. The PR reports 978 Web UI tests, lint and build passing in isolation and a Chrome before/after check with a mock host, not a live Sunshine instance. [Four Web UI shards and the CI gate passed](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/51946738259); Windows was skipped.

## Disconnecting without closing the app

[PR #1767](https://github.com/AlkaidLab/foundation-sunshine/pull/1767) translates the option to close the app on disconnect. With the option off, a tracked app can keep running. Entries without a tracked process, such as Desktop, need a new streaming session.

The [follow-up](https://github.com/AlkaidLab/foundation-sunshine/pull/1767/commits/7dbc0ad41bb2e8cd56ee4bf691c118256a8661f6) also regenerated the Korean search label. The generator check and three regression tests passed, covering patch reversal, [lookup by Korean title](https://github.com/AlkaidLab/foundation-sunshine/pull/1767#discussion_r5035357016) and conditional display in both settings templates. [All four Web UI shards and the CI gate passed](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/51380054052). [CodeRabbit's follow-up](https://github.com/AlkaidLab/foundation-sunshine/runs/158747376618) raised no new actionable comments. No browser or live disconnect test was performed.

## Minimum FPS in Korean

[PR #1763](https://github.com/AlkaidLab/foundation-sunshine/pull/1763) explains when a frame is repeated and why the encoder may reduce repetition under load. Only the Korean tooltip changes. [Web UI checks passed](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/51055124242); streaming performance was not tested.

## DualSense settings in Korean

[PR #1757](https://github.com/AlkaidLab/foundation-sunshine/pull/1757) translates the Back/Select option added in [#1724](https://github.com/AlkaidLab/foundation-sunshine/pull/1724). It explains when the button sends a touchpad click instead of Create/Share without changing input behavior. Three focused tests passed. A comparison using the pinned shared UI labels found changes only for the target setting in Korean. [All four Web UI shards and the CI gate passed](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/50744444070); physical controller behavior was not tested.

## Pairing in Korean

[PR #1756](https://github.com/AlkaidLab/foundation-sunshine/pull/1756) translates the PIN and QR buttons and their descriptions. The QR warning names the manual PIN tab instead of pointing “below” it, so the instructions work across layouts. Eight focused tests passed on the initial patch. After [updating the fallback for partial translations](https://github.com/AlkaidLab/foundation-sunshine/pull/1756/commits/2a55d703545ce04bef0c457961dba7bcd104eec6), [all four Web UI shards and the CI gate passed](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/51303767120). The preview did not exercise live pairing or QR generation.

## Remote direct access

[`github:AlkaidLab/foundation-sunshine#1746`](https://github.com/AlkaidLab/foundation-sunshine/pull/1746) proposed three Korean strings for the host's **Clients and Pairing** screen. The confirmation preserved the device name, code comparison and warning that approval may briefly interrupt active streams. The PR reports isolated translation and mock layout checks, not an actual device enrollment.

On December 19, 2026, [upstream closed the PR without merging](https://github.com/AlkaidLab/foundation-sunshine/pull/1746#issuecomment-7865966726). The feature was still in development and the team planned to maintain the copy itself.

## Merged contributions

| Stable ID | Change | Upstream validation |
|---|---|---|
| `github:AlkaidLab/foundation-sunshine#1275` | [#1275](https://github.com/AlkaidLab/foundation-sunshine/pull/1275): move app-scan action buttons below the result content on screens up to 480px wide | [Web UI shards and CI gate](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/43715450178) |
| `github:AlkaidLab/foundation-sunshine#1276` | [#1276](https://github.com/AlkaidLab/foundation-sunshine/pull/1276): add 13 missing Korean labels for app types, cover and image controls, and scan input modes | [Web UI shards and CI gate](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/43715573917) |
| `github:AlkaidLab/foundation-sunshine#1543` | [#1543](https://github.com/AlkaidLab/foundation-sunshine/pull/1543): translate nine AppEditor strings for advanced options and unsaved changes | [Web UI shards and CI gate](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/46340504970) |

The [November 25 stable release](https://github.com/AlkaidLab/foundation-sunshine/releases/tag/v2026.1125.34136.%E6%9D%82%E9%B1%BC) contains both November 15 changes: the responsive layout rule and all 13 Korean labels. The [December 2 stable release](https://github.com/AlkaidLab/foundation-sunshine/releases/tag/v2026.1202.61647.%E6%9D%82%E9%B1%BC) lists the November 30 AppEditor contribution, and its source contains all nine translated values.

The PRs report visual checks at narrow and desktop widths using isolated Web UI previews. For #1543, the checks also covered button actions, focus return, and keeping or discarding edits in the actual AppEditor with the pinned shared UI. Windows and release jobs were skipped on the PRs; no installed-app or end-to-end streaming validation is claimed.
