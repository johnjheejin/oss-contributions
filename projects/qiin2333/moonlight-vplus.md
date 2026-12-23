# qiin2333/moonlight-vplus

Moonlight V+ is an Android client for streaming games and desktop applications from a PC running Sunshine.

- Upstream: [qiin2333/moonlight-vplus](https://github.com/qiin2333/moonlight-vplus)
- Contribution fork: [johnjheejin/moonlight-vplus](https://github.com/johnjheejin/moonlight-vplus)
- Current PR status: [Contribution history](../../history/README.md)
- Related project: [Official Moonlight for Android — Korean Weblate translations](../moonlight-stream/moonlight-android.md). These translations are separate from the V+ pull requests.

## Touchpad swipe direction

[#1096](https://github.com/qiin2333/moonlight-vplus/pull/1096) adds a Korean label and explains when to enable axis correction: swiping right moves the pointer down, or swiping up moves it right. It does not change input behavior.

Devin used AAPT2 to verify both strings in the root and non-root debug APKs built from `e0f4c7d` with the patch. Each variant passed 1,741 tests with two skipped. Lint found no errors and no warnings on the changed file or new keys. [Android CI](https://github.com/qiin2333/moonlight-vplus/actions/runs/51369252771) required maintainer approval. The setting was not tested on a physical device.

## Floating ball triple-tap action

[#1093](https://github.com/qiin2333/moonlight-vplus/pull/1093) adds the Korean title and description for the [triple-tap setting](https://github.com/qiin2333/moonlight-vplus/pull/1082). It leaves tap timing and the default action unchanged.

Devin checked both Korean strings in the unsigned root and non-root debug APKs built from `476a6a3` with the patch. Each variant passed 1,725 tests, including 13 settings resource tests, with two haptics tests skipped. Lint reported no errors or warnings on the changed file. The [submitted revision](https://github.com/qiin2333/moonlight-vplus/pull/1093/files) uses the same Korean file on a newer base. [Android CI](https://github.com/qiin2333/moonlight-vplus/actions/runs/51289168901) required maintainer approval. The gesture and layout were not tested on a device.

## Remote direct access

[`github:qiin2333/moonlight-vplus#1071`](https://github.com/qiin2333/moonlight-vplus/pull/1071) proposed four Korean strings for the Android approval dialog, covering code comparison, device approval in Sunshine and expired requests. The [host-side proposal](https://github.com/AlkaidLab/foundation-sunshine/pull/1746) covered the same flow.

On December 19, 2026, [upstream closed the PR without merging](https://github.com/qiin2333/moonlight-vplus/pull/1071#issuecomment-7866008687). The feature was still in development and the team planned to maintain the copy itself.

The [PR](https://github.com/qiin2333/moonlight-vplus/pull/1071) reports XML parsing, duplicate-key checks, substitution of codes with leading zeros, and a patch application check. These checks do not establish how the dialog renders on a device. [Android CI](https://github.com/qiin2333/moonlight-vplus/actions/runs/50470160207) required maintainer approval on December 19 for head `f74b253f`.
