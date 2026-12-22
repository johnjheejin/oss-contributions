# moonlight-stream/moonlight-android

[Moonlight for Android](https://github.com/moonlight-stream/moonlight-android) is the official Android client for streaming games and desktop applications from a PC. It is distinct from [Moonlight V+](../qiin2333/moonlight-vplus.md).

## Korean translation coverage

On December 21, 2026, I translated three missing strings and revised six existing translations in [Weblate](https://hosted.weblate.org/projects/moonlight/moonlight-android/ko/). The local network permission message brought the component from 253 to **254 of 254 strings translated**. These contributions are separate from GitHub PR totals.

### Three new translations

| Weblate entry | Korean translation |
|---|---|
| [Guide button setting](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=bd8406a1851c9385) | 게임패드 가이드 버튼 표시 |
| [Guide button description](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=3143980436351402) | 가상 컨트롤러에 GUIDE 버튼을 표시합니다 |
| [Local network permission](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=a77a9af46e056362) | Moonlight가 주변 호스트와 통신하려면 로컬 네트워크 권한이 필요합니다 |

### Six revisions

The changes clarify what a setting does, when it applies, and what to check if a connection fails. The mouse description now refers to acceleration rather than singling out a game genre.

| Weblate entry | Revised Korean translation |
|---|---|
| [View details](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=89e952906f5ea12d) | 세부정보 보기 |
| [Connection failure](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=d7675ad3e0f2a192) | 지정된 컴퓨터에 연결할 수 없습니다. 방화벽에서 필요한 포트가 허용되어 있는지 확인하세요. |
| [Video frame rate](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=f3da52f4a5611484) | 영상 프레임 속도 |
| [Picture-in-picture setting](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=5331658d973dbf72) | 화면 속 화면(PiP) 보기 전용 모드 사용 |
| [Picture-in-picture description](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=5a54fb4eaf6c3489) | 다른 작업을 하면서 스트리밍 화면을 볼 수 있지만 제어할 수는 없습니다 |
| [Remote desktop mouse mode](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=dae4163c6c790414) | 원격 데스크톱 사용 시 마우스 가속이 더 자연스럽게 동작할 수 있지만, 많은 게임과 호환되지 않습니다. |

### Verification · December 22, 2026

Capitalization warnings fell from seven to one. The remaining `GUIDE` matches the [button label shown on screen](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/java/com/limelight/binding/input/virtual_controller/VirtualControllerConfigurationLoader.java#L340-L343).

Weblate marked all nine entries as translated, not approved. In the [upstream Korean resource file at 10ce79fc](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/res/values-ko/strings.xml), the three new keys were absent and the six older translations were unchanged. Release and device verification are still pending.
