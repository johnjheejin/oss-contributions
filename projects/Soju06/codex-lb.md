# Soju06/codex-lb

Codex-lb is a proxy and load balancer that pools multiple ChatGPT accounts behind endpoints for Codex and OpenAI-compatible clients. Its dashboard provides account management, usage tracking and API-key controls for developers operating that shared account pool.

- Upstream: [Soju06/codex-lb](https://github.com/Soju06/codex-lb)
- Contribution fork: [johnjheejin/codex-lb](https://github.com/johnjheejin/codex-lb)
- Public registry: [`data/contributions.json`](../../data/contributions.json)

## Tracked contributions

| Stable ID | Pull request | Purpose |
|---|---|---|
| `github:Soju06/codex-lb#2864` | [#2864](https://github.com/Soju06/codex-lb/pull/2864) | Document WSS_PROXY alongside WS_PROXY in the settings reference |
| `github:Soju06/codex-lb#2595` | [#2595](https://github.com/Soju06/codex-lb/pull/2595) | Restore native stream documentation and require patched urllib3 2.8.0 |
| `github:Soju06/codex-lb#1526` | [#1526](https://github.com/Soju06/codex-lb/pull/1526) | Release SQLite handles before Windows backup and recovery file mutations |
| `github:Soju06/codex-lb#2114` | [#2114](https://github.com/Soju06/codex-lb/pull/2114) | Filter vendor events from public Responses streams; partial fix for #1934 |

## Upstream references

In [#2864](https://github.com/Soju06/codex-lb/pull/2864), I [added WSS_PROXY to the settings table](https://github.com/Soju06/codex-lb/pull/2864/commits/a68fa91fdc4845cf83058b05be04f1118e94edb0). A [follow-up from another contributor](https://github.com/Soju06/codex-lb/pull/2864/commits/b7fd8390e43d88e05fdd632e0e8728aa44cf50a7) updated the generator so the entry survives regeneration. The [strict documentation build](https://github.com/Soju06/codex-lb/actions/runs/51066231365) and [required CI](https://github.com/Soju06/codex-lb/actions/runs/51066231702) passed on that revision.

After [review](https://github.com/Soju06/codex-lb/pull/2864#pullrequestreview-6471148795), I [clarified proxy precedence](https://github.com/Soju06/codex-lb/pull/2864/commits/2779ca1844fb3e81178ee6eca5accc77bcff1819) for direct WebSocket connections and distinguished it from the default aiohttp session's SOCKS connector. All 11 rows in the generated environment table matched the reference. This was a documentation change, not a change to routing.

On December 23, [CI](https://github.com/Soju06/codex-lb/actions/runs/51289810422) and the [strict docs build](https://github.com/Soju06/codex-lb/actions/runs/51289810622) passed on `4d6a60f`. On the [test merge with main](https://github.com/Soju06/codex-lb/commit/5101815826816455d28b681047e1cd924051934f), the generator reproduced all 349 lines, preserving both the proxy guidance and the updated registry client default (`0.180.0`). Three focused tests passed locally with Python packages that differed from the lockfile.

[#2595](https://github.com/Soju06/codex-lb/pull/2595) merged into main on October 15, 2026, with the native-stream documentation correction, a urllib3 minimum of `>=2.8.0`, and a lockfile update to 2.8.0. [CI](https://github.com/Soju06/codex-lb/actions/runs/38045484809) passed on PR head `1b55e5b`, including the Docker Trivy gate and CI Required; frontend and Helm jobs were skipped by change detection.

Checked December 3, 2026: neither the latest stable tag [v1.24.0](https://github.com/Soju06/codex-lb/releases/tag/v1.24.0) nor the latest beta tag [v1.25.0-beta.9](https://github.com/Soju06/codex-lb/releases/tag/v1.25.0-beta.9) contains the [#2595 merge commit](https://github.com/Soju06/codex-lb/commit/a563790abe7b30612b53dbacc9d6341e04c5293e). This is a main-branch merge, not a claim about published builds or installed versions.

- The [README Contributors section](https://github.com/Soju06/codex-lb#contributors-) lists `daydreamer.jin` (`@johnjheejin`) with a profile image and code, tests and documentation credits.
- The [v1.23.0 release notes](https://github.com/Soju06/codex-lb/releases/tag/v1.23.0) include #1526 and introduce `@johnjheejin` under New Contributors.
- The [v1.25.0-beta.6 release notes](https://github.com/Soju06/codex-lb/releases/tag/v1.25.0-beta.6) credit `@johnjheejin` for #2114, which filters vendor events from public Responses streams while preserving native Codex streams.

Implementation details, review discussion and workflow evidence stay in the pull requests.
