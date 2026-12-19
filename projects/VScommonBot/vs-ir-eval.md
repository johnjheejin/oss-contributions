# VScommonBot/vs-ir-eval

VentureSquare's IR evaluation skill and prompt package.

- Upstream: [VScommonBot/vs-ir-eval](https://github.com/VScommonBot/vs-ir-eval)
- Contribution fork: [johnjheejin/vs-ir-eval](https://github.com/johnjheejin/vs-ir-eval)
- Current PR status: [Contribution history](../../history/README.md)

## Tracked contributions

| Stable ID | Pull request | Change |
|---|---|---|
| `github:VScommonBot/vs-ir-eval#4` | [Align disclosures and Do Gap guidance](https://github.com/VScommonBot/vs-ir-eval/pull/4) | Documents consent-based transfer via the authenticated VentureSquare gateway and clarifies that Do Gap is an evidence cross-check, not a separate score. |
| `github:VScommonBot/vs-ir-eval#5` | [Use the root prompts in the demo web app](https://github.com/VScommonBot/vs-ir-eval/pull/5) | Removes duplicate prompt files and updates the demo's consent wording to match the gateway. |
| `github:VScommonBot/vs-ir-eval#6` | [Add the local calculator to the evaluation flow](https://github.com/VScommonBot/vs-ir-eval/pull/6) | Adds guidance to run the calculator before writing the report when Python and the repository are available. |

On December 19, 2026, GitHub reported all three PRs open and mergeable. The conflicts previously reported for #4 and #5 were no longer present.

## Validation boundary

The public PR descriptions report 24 passing Python unit tests for each PR. [#5](https://github.com/VScommonBot/vs-ir-eval/pull/5) also reports PHP syntax checks and a local stub-bridge test covering the English and Korean root prompts and the missing-file fallback. On December 19, the test workflows for [#4](https://github.com/VScommonBot/vs-ir-eval/actions/runs/50453974720), [#5](https://github.com/VScommonBot/vs-ir-eval/actions/runs/50453975459) and [#6](https://github.com/VScommonBot/vs-ir-eval/actions/runs/50453975631) required maintainer approval. These local results are not CI passes.
