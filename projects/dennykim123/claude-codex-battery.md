# dennykim123/claude-codex-battery

Battery displays remaining Claude Code and Codex usage limits as battery icons in the macOS menu bar or Windows system tray. Developers can check remaining capacity and reset times without interrupting their work to open a separate usage screen; Windows support is currently experimental.

- Upstream: [dennykim123/claude-codex-battery](https://github.com/dennykim123/claude-codex-battery)
- Contribution fork: [johnjheejin/claude-codex-battery](https://github.com/johnjheejin/claude-codex-battery)
- Public registry: [`data/contributions.json`](../../data/contributions.json)

## Tracked contributions

| Stable ID | Pull request | Purpose |
|---|---|---|
| `github:dennykim123/claude-codex-battery#15` | [#15](https://github.com/dennykim123/claude-codex-battery/pull/15) | Skip expired Codex fallback windows on Windows |
| `github:dennykim123/claude-codex-battery#5` | [#5](https://github.com/dennykim123/claude-codex-battery/pull/5) | Add the native Windows tray application |
| `github:dennykim123/claude-codex-battery#8` | [#8](https://github.com/dennykim123/claude-codex-battery/pull/8) | Preserve connected provider status when usage rows are hidden |
| `github:dennykim123/claude-codex-battery#10` | [#10](https://github.com/dennykim123/claude-codex-battery/pull/10) | Add six built-in mascots and a tray-scale character picker |

Detailed implementation history and current lifecycle status stay in each pull request and the [contribution history](../../history/README.md).

Checked December 3, 2026: #8, #10, and #15 are open without merge conflicts. Windows build-and-test passed on the November 30 conflict-resolution heads for [#8 (`0fee519`)](https://github.com/dennykim123/claude-codex-battery/actions/runs/46329767461/job/141556647884) and [#15 (`ace468b`)](https://github.com/dennykim123/claude-codex-battery/actions/runs/46329702542/job/141556436511), and on the existing [#10 (`a5c07f8`) head](https://github.com/dennykim123/claude-codex-battery/actions/runs/33270854586/job/99148947375). These are PR checks, not installed-app or live API validation.

#15 changes the Windows fallback only, not macOS issue #11 or OAuth refresh. Missing or invalid reset values retain their existing behavior.

## Upstream references

The [upstream README](https://github.com/dennykim123/claude-codex-battery#readme) credits `@johnjheejin` under Windows contributors for "production port and stabilization" (#5), alongside the initial Windows prototype contributor.

Reference checked on 2026-12-03.
