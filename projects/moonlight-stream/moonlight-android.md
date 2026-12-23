# moonlight-stream/moonlight-android

[Moonlight for Android](https://github.com/moonlight-stream/moonlight-android) is the official Android client for streaming games and desktop applications from a PC. It is distinct from [Moonlight V+](../qiin2333/moonlight-vplus.md).

## Korean translation review · December 22, 2026

I reviewed all 254 Korean strings and contributed changes to **112 distinct keys** through [Weblate](https://hosted.weblate.org/projects/moonlight/moonlight-android/ko/): three missing translations and 109 revisions. Repeat edits count once. The [upstream translation commit](https://github.com/moonlight-stream/moonlight-android/commit/da8789a11d5e96757a904ae8f776a1788e4d7955) matches all 112 changes. These are not additional pull requests.

The review focused on decisions people make while streaming: whether an action quits the running app, what a connection warning means, and how bitrate affects quality and performance. I checked formatting and line breaks, then compiled and linked the candidate resources with AAPT2.

The translation branch has **254/254** strings. At [master 10ce79fc](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/res/values-ko/strings.xml), the three new keys were absent and the other 109 still had their earlier wording. Translation sync does not establish release or device availability.

## English source clarification

The simplified layout can still show Guide when its separate setting is enabled. [#1667](https://github.com/moonlight-stream/moonlight-android/pull/1667) proposes changing two English strings to reflect that exception, without changing controls or defaults.

On December 23, Devin applied the two edits from `61a6064` to [master at 3946df1](https://github.com/moonlight-stream/moonlight-android/commit/3946df1bebf591626354e963325fa21fed473ffd), checked both Guide toggle paths in the source and verified both strings with standalone AAPT2. This did not run either Gradle variant, exercise the v4 native dependencies or verify the layout on a device. See [history](../../history/README.md) for PR status.

## First nine changes

The local network permission message brought the component from 253 to 254 translated strings on December 21. The examples below are included in the 112 distinct keys.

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
| [View details](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=89e952906f5ea12d) | 세부 정보 보기 |
| [Connection failure](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=d7675ad3e0f2a192) | 지정된 컴퓨터에 연결할 수 없습니다. 방화벽에서 필요한 포트가 허용되어 있는지 확인하세요. |
| [Video frame rate](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=f3da52f4a5611484) | 영상 프레임 속도 |
| [Picture-in-picture setting](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=5331658d973dbf72) | 화면 속 화면(PiP) 보기 전용 모드 사용 |
| [Picture-in-picture description](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=5a54fb4eaf6c3489) | 다른 작업을 하면서 스트리밍 화면을 볼 수 있지만 제어할 수는 없습니다 |
| [Remote desktop mouse mode](https://hosted.weblate.org/translate/moonlight/moonlight-android/ko/?checksum=dae4163c6c790414) | 원격 데스크톱에서 마우스 가속이 더 자연스럽게 느껴질 수 있습니다. 이 모드는 많은 게임과 호환되지 않습니다. |

### Verification · December 22, 2026

Capitalization warnings fell from seven to one. The remaining `GUIDE` matches the [button label shown on screen](https://github.com/moonlight-stream/moonlight-android/blob/10ce79fc844d15c387bc2e2fbd8750ec5d602c5f/app/src/main/java/com/limelight/binding/input/virtual_controller/VirtualControllerConfigurationLoader.java#L340-L343).

Weblate marked the entries as translated. This is not a claim of reviewer approval.
