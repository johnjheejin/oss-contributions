# AprilNEA/OpenLogi

OpenLogi is a local-first Rust alternative to Logitech Options+. It uses HID++ to remap buttons and configure DPI and SmartShift without an account or telemetry.

- Upstream: [AprilNEA/OpenLogi](https://github.com/AprilNEA/OpenLogi)
- Contribution fork: [johnjheejin/OpenLogi](https://github.com/johnjheejin/OpenLogi)
- Current PR status: [Contribution history](../../history/README.md)

## Korean localization

On 2026-12-21, 91 Korean translations were submitted through Crowdin for the [Flow section of the desktop UI](https://github.com/AprilNEA/OpenLogi/blob/51f444d88e214ed0652d7641750b74a998267b6a/crates/openlogi-ui/locales/en.toml#L927-L1021). They cover switching between computers, pairing and recovery from connection errors. All 91 source and translation pairs were verified after reloading the editor. Three product-name or placeholder-only entries were left unchanged.

This was a translation contribution, not a pull request. [Upstream synchronization](https://github.com/AprilNEA/OpenLogi/blob/51f444d88e214ed0652d7641750b74a998267b6a/.github/workflows/crowdin.yml), approval and inclusion in a release are separate steps.

## Tracked contribution

| Stable ID | Pull request |
|---|---|
| `github:AprilNEA/OpenLogi#2838` | [Recover inventory after a watcher panic](https://github.com/AprilNEA/OpenLogi/pull/2838) |

Originally opened as a draft on 2026-12-15 from `codex/recover-inventory-watcher` into `master`. The change keeps the inventory event stream open by retrying with a fresh hotplug subscription after a polling panic. It withdraws affected channels and drains old HID handles before reopening the devices.

## Validation boundary

- **Author-reported Windows testing:** The [public PR's Testing section](https://github.com/AprilNEA/OpenLogi/pull/2838#testing) describes a controlled comparison using a physical MX Vertical and a Unifying receiver. After an injected polling panic, the original event stream closed with no fresh snapshot in 14.1 seconds; the patched agent published a fresh snapshot within 5.0 seconds without restarting the GUI or agent. An ordinary USB replug did not trigger the panic. The author also reports that the focused replay failed on the original code and passed on the patch, and that 241 device and 27 agent inventory tests passed. The wider run passed 3,111 tests after excluding 14 Flow loopback timeouts also reproduced on the unmodified base.
- **Greptile:** The [automated review](https://github.com/AprilNEA/OpenLogi/pull/2838#issuecomment-7738813596) reported success on the [PR head](https://github.com/AprilNEA/OpenLogi/pull/2838/commits/367c1dc802ef8643f5dfe1cbe326d0fe3dc2623a). This is not a GitHub Actions result or maintainer approval.
- **GitHub Actions:** The [CI run](https://github.com/AprilNEA/OpenLogi/actions/runs/49454034300) and four Build runs ([initial](https://github.com/AprilNEA/OpenLogi/actions/runs/49454034336), [later](https://github.com/AprilNEA/OpenLogi/actions/runs/49546165688), [later](https://github.com/AprilNEA/OpenLogi/actions/runs/49546165672), [latest](https://github.com/AprilNEA/OpenLogi/actions/runs/49546168199)) showed `action_required` with no jobs. They required maintainer approval to run; there was no hosted pass or failure.
