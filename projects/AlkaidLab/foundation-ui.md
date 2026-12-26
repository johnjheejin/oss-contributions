# AlkaidLab/foundation-ui

Foundation UI is the shared library of Material 3 Expressive design tokens, styles, and Vue components used by Foundation Panel and the [Foundation Sunshine](foundation-sunshine.md) Web UI. It is separate from the Sunshine streaming host.

- Upstream: [AlkaidLab/foundation-ui](https://github.com/AlkaidLab/foundation-ui)
- Contribution fork: [johnjheejin/foundation-ui](https://github.com/johnjheejin/foundation-ui)
- Current PR status: [Contribution history](../../history/README.md)

## Tracked contributions

| Stable ID | Pull request | Change |
|---|---|---|
| `github:AlkaidLab/foundation-ui#120` | [#120: Add Korean feedback copy](https://github.com/AlkaidLab/foundation-ui/pull/120) | Localizes the feedback button and panel while preserving log disclosure, send consent, retry wording, placeholders, and existing locale fallbacks. |
| `github:AlkaidLab/foundation-ui#123` | [#123: Keyboard clock-face selection](https://github.com/AlkaidLab/foundation-ui/pull/123) | Uses a single tab stop and arrow keys to select among 15 clock faces. |

## Verification

- [The PR description](https://github.com/AlkaidLab/foundation-ui/pull/120) reports local `npm ci` and `npm test` verification: **2,442 passed, 0 failed, 3 skipped**. The Korean button and panel were checked in the mock gallery at 360 × 800 and 1280 × 900 only. A real Sunshine build was not tested and no feedback was submitted.
- On December 19, [upstream CI](https://github.com/AlkaidLab/foundation-ui/actions/runs/50455502112) for head `3580ac23717f7f37380c9a54f5b40e7f218e3687` reported `action_required` with zero jobs, awaiting maintainer approval. It has not passed.
- [PR #123](https://github.com/AlkaidLab/foundation-ui/pull/123) reports three new regression tests, 2,443 tests passed, three skipped and a keyboard check in Chromium. A screen reader was not tested. In a separate four-way parallel run, the same three tests failed on the baseline and the PR branch; the three new tests passed. On December 26, [upstream CI](https://github.com/AlkaidLab/foundation-ui/actions/runs/51946756656) for `d2b915fc` was awaiting approval, with no jobs started.
