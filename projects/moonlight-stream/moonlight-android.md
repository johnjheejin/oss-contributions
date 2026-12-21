# moonlight-stream/moonlight-android

[Moonlight for Android](https://github.com/moonlight-stream/moonlight-android) is the official Android client for streaming games and desktop applications from a PC. It is distinct from [Moonlight V+](../qiin2333/moonlight-vplus.md).

## Korean on-screen controls

On December 21, 2026, I saved two translations in Weblate and reopened both entries to verify their translated status. These are translation contributions, not GitHub pull requests.

| Setting | Korean translation |
|---|---|
| [Show Guide Button](https://github.com/moonlight-stream/moonlight-android/blob/b48494cb96bff23d8886c4775cc4f39a1075495d/app/src/main/res/values/strings.xml#L212) | 게임패드 가이드 버튼 표시 |
| [Show the guide button on screen](https://github.com/moonlight-stream/moonlight-android/blob/b48494cb96bff23d8886c4775cc4f39a1075495d/app/src/main/res/values/strings.xml#L213) | 가상 컨트롤러에 GUIDE 버튼을 표시합니다 |

The title identifies a gamepad button, not a help action. The description preserves the [on-screen label `GUIDE`](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/java/com/limelight/binding/input/virtual_controller/VirtualControllerConfigurationLoader.java#L340-L343), which Weblate flagged for consecutive capitals. Review approval, source synchronization and inclusion in a released app have not been verified.
