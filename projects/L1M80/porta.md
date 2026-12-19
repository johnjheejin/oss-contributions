# L1M80/porta

Porta is a self-hosted web interface for local Antigravity Agent Manager sessions, accessible from a phone, tablet or remote browser. A lightweight language-server bridge and mobile-friendly PWA let developers follow and interact with agent conversations away from their desktop.

- Upstream: [L1M80/porta](https://github.com/L1M80/porta)
- Contribution fork: [johnjheejin/porta](https://github.com/johnjheejin/porta)
- Public registry: [`data/contributions.json`](../../data/contributions.json)

## Tracked contributions

| Stable ID | Pull request | Purpose |
|---|---|---|
| `github:L1M80/porta#99` | [#99](https://github.com/L1M80/porta/pull/99) | Sort workspaces by recency and expose workspace-less conversations |
| `github:L1M80/porta#100` | [#100](https://github.com/L1M80/porta/pull/100) | Cap conversation loading to protect the language server |
| `github:L1M80/porta#102` | [#102](https://github.com/L1M80/porta/pull/102) | Group conversations by project metadata |
| `github:L1M80/porta#103` | [#103](https://github.com/L1M80/porta/pull/103) | Render requested file permissions |
| `github:L1M80/porta#121` | [#121](https://github.com/L1M80/porta/pull/121) | Original subagent status-card submission, superseded by #122 |
| `github:L1M80/porta#122` | [#122](https://github.com/L1M80/porta/pull/122) | Add subagent status cards and message transforms |
| `github:L1M80/porta#133` | [#133](https://github.com/L1M80/porta/pull/133) | Original target selector persistence submission, superseded by #134 |
| `github:L1M80/porta#134` | [#134](https://github.com/L1M80/porta/pull/134) | Cover target selector persistence across reload and mobile resume |
| `github:L1M80/porta#135` | [#135](https://github.com/L1M80/porta/pull/135) | Document named Cloudflare Tunnel ingress routing to the local proxy |
| `github:L1M80/porta#150` | [#150](https://github.com/L1M80/porta/pull/150) | Assert that the hub discovery request carries the expected CSRF header to the loopback mock |

Pull request #121 and #122 share the same implementation commit. The earlier pull request was closed without merge and replaced by #122, so both lifecycle records remain in the public ledger.

Pull request #133 was closed after its branch name failed PR Lint and was replaced by #134. It is retained as a lifecycle record, not an additional merged contribution.

## Upstream references

The [v0.16.1 release notes](https://github.com/L1M80/porta/releases/tag/v0.16.1) describe the named tunnel documentation (#135) and target-selector regression coverage (#134), and thank `@johnjheejin` for those contributions.

Reference checked on 2026-09-06.
