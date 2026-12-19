# qiin2333/moonlight-vplus

Moonlight V+ is an Android client for streaming games and desktop applications from a PC running Sunshine.

- Upstream: [qiin2333/moonlight-vplus](https://github.com/qiin2333/moonlight-vplus)
- Contribution fork: [johnjheejin/moonlight-vplus](https://github.com/johnjheejin/moonlight-vplus)
- Current PR status: [Contribution history](../../history/README.md)

## Remote direct access

[`github:qiin2333/moonlight-vplus#1071`](https://github.com/qiin2333/moonlight-vplus/pull/1071) adds four Korean strings to the Android approval dialog. They tell users where to compare the code, how to approve the device in Sunshine, and what to do if the request expires. This complements the [host-side Korean dialog](https://github.com/AlkaidLab/foundation-sunshine/pull/1746).

## Verification

The [PR](https://github.com/qiin2333/moonlight-vplus/pull/1071) reports XML parsing, duplicate-key checks, substitution of codes with leading zeros, and a patch application check. These checks do not establish how the dialog renders on a device. [Android CI](https://github.com/qiin2333/moonlight-vplus/actions/runs/50470160207) required maintainer approval on December 19 for head `f74b253f`.
