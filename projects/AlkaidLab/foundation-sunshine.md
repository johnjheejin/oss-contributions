# AlkaidLab/foundation-sunshine

Foundation Sunshine is a fork of Sunshine, a self-hosted game-streaming host for Moonlight. It provides a Web UI to configure the host and manage the applications available to stream.

- Upstream: [AlkaidLab/foundation-sunshine](https://github.com/AlkaidLab/foundation-sunshine)
- Contribution fork: [johnjheejin/foundation-sunshine](https://github.com/johnjheejin/foundation-sunshine)
- Current PR status: [Contribution history](../../history/README.md)

## Merged contributions

| Stable ID | Change | Upstream validation |
|---|---|---|
| `github:AlkaidLab/foundation-sunshine#1275` | [#1275](https://github.com/AlkaidLab/foundation-sunshine/pull/1275): move app-scan action buttons below the result content on screens up to 480px wide | [Web UI shards and CI gate](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/43715450178) |
| `github:AlkaidLab/foundation-sunshine#1276` | [#1276](https://github.com/AlkaidLab/foundation-sunshine/pull/1276): add 13 missing Korean labels for app types, cover and image controls, and scan input modes | [Web UI shards and CI gate](https://github.com/AlkaidLab/foundation-sunshine/actions/runs/43715573917) |

Both landed on November 15, 2026. The [November 25 stable release](https://github.com/AlkaidLab/foundation-sunshine/releases/tag/v2026.1125.34136.%E6%9D%82%E9%B1%BC) includes both merge commits. The tag's source contains the responsive layout rule and all 13 Korean labels.

The PRs report visual checks at narrow and desktop widths using an isolated Web UI fixture. Windows and release jobs were skipped on the PRs; no installed-app or end-to-end streaming validation is claimed. Scan-warning translations were outside the merged localization scope.
