# HushThreads

HushThreads is a collection of optional Android patches for Threads.

- Upstream: [SysAdminDoc/HushThreads](https://github.com/SysAdminDoc/HushThreads)
- Contribution fork: [johnjheejin/HushThreads](https://github.com/johnjheejin/HushThreads)
- Current PR status: [Contribution history](../../history/README.md)

## Analytics batch alarms

[`github:SysAdminDoc/HushThreads#47`](https://github.com/SysAdminDoc/HushThreads/pull/47) follows [discussion #46](https://github.com/SysAdminDoc/HushThreads/discussions/46#discussioncomment-20547030). The proposal is opt-in and does not claim a measured battery improvement.

## Verification

The draft reports local Gradle results at `d4c7c36`: 155 patch tests passed, 43 fixture tests passed with 223 skipped, and 1,278 extension tests passed with one skipped. The stock Threads 459.0.0.50.69 fixture was among the skipped tests. A check on a previously modified 458 installation does not establish compatibility with stock 459.

On December 19, 2026, [upstream CI](https://github.com/SysAdminDoc/HushThreads/actions/runs/50507385050) required approval. Stock-version coverage, a full integration run, notification delivery and device power measurements remained outstanding.
