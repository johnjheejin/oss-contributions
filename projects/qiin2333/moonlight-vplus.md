# qiin2333/moonlight-vplus

Moonlight V+ is an Android client for streaming games and desktop applications from a PC running Sunshine.

- Upstream: [qiin2333/moonlight-vplus](https://github.com/qiin2333/moonlight-vplus)
- Contribution fork: [johnjheejin/moonlight-vplus](https://github.com/johnjheejin/moonlight-vplus)
- Current PR status: [Contribution history](../../history/README.md)
- Related project: [Official Moonlight for Android — Korean Weblate translations](../moonlight-stream/moonlight-android.md). These translations are separate from the V+ pull request.

## Remote direct access

[`github:qiin2333/moonlight-vplus#1071`](https://github.com/qiin2333/moonlight-vplus/pull/1071) proposed four Korean strings for the Android approval dialog, covering code comparison, device approval in Sunshine and expired requests. The [host-side proposal](https://github.com/AlkaidLab/foundation-sunshine/pull/1746) covered the same flow.

On December 19, 2026, [upstream closed the PR without merging](https://github.com/qiin2333/moonlight-vplus/pull/1071#issuecomment-7866008687). The feature was still in development and the team planned to maintain the copy itself.

## Verification

The [PR](https://github.com/qiin2333/moonlight-vplus/pull/1071) reports XML parsing, duplicate-key checks, substitution of codes with leading zeros, and a patch application check. These checks do not establish how the dialog renders on a device. [Android CI](https://github.com/qiin2333/moonlight-vplus/actions/runs/50470160207) required maintainer approval on December 19 for head `f74b253f`.
