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

Checked 2026-12-17 UTC: all three PRs are open and none have landed. GitHub reported merge conflicts for #4 and #5 but not #6.

## Validation boundary

The public PR descriptions report 24 passing Python unit tests for each PR. [#5](https://github.com/VScommonBot/vs-ir-eval/pull/5) also reports PHP syntax checks and a local stub-bridge test covering the English and Korean root prompts and the missing-file fallback. GitHub showed no check rollup on the three PR heads at the time of the ledger update. The ledger did not rerun upstream tests.
