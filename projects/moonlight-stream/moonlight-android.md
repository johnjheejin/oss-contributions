# moonlight-stream/moonlight-android

[Moonlight for Android](https://github.com/moonlight-stream/moonlight-android) is the official Android client for streaming games and desktop applications from a PC. It is distinct from [Moonlight V+](../qiin2333/moonlight-vplus.md).

## Korean translation coverage

On December 21, 2026, the official Android component reached **254 of 254 strings translated (100%)** in Weblate. I contributed the three strings below. The local network permission message was the last untranslated string, taking the count from 253 to 254. These translations are not included in the GitHub PR totals.

| English source | Korean translation |
|---|---|
| [Show Guide Button](https://github.com/moonlight-stream/moonlight-android/blob/b48494cb96bff23d8886c4775cc4f39a1075495d/app/src/main/res/values/strings.xml#L212) | 게임패드 가이드 버튼 표시 |
| [Show the guide button on screen](https://github.com/moonlight-stream/moonlight-android/blob/b48494cb96bff23d8886c4775cc4f39a1075495d/app/src/main/res/values/strings.xml#L213) | 가상 컨트롤러에 GUIDE 버튼을 표시합니다 |
| [Moonlight requires local network permissions to communicate with nearby hosts](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/res/values/strings.xml#L270) | Moonlight가 주변 호스트와 통신하려면 로컬 네트워크 권한이 필요합니다 |

Weblate reported no untranslated strings and seven strings with capitalization warnings across the component. One is the GUIDE description: it preserves the [button label shown on screen](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/java/com/limelight/binding/input/virtual_controller/VirtualControllerConfigurationLoader.java#L340-L343).

Translation coverage is not review approval or release coverage. At the time of the check, the three entries were marked translated, not approved, and their keys were not yet in the [upstream Korean resource file](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/res/values-ko/strings.xml).
