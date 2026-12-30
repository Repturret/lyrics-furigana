# Lyrics Furigana for Spicy Lyrics

[English](./README.md)

Spotify 데스크톱의 Spicy Lyrics 가사 화면에 **일본어 후리가나**와 **가사 번역**을 더하는 Spicetify 확장입니다. Spicy Lyrics는 그대로 두고 그 위에서 따로 동작하므로, Spicy Lyrics는 평소처럼 업데이트하면 됩니다.

## 기능

**후리가나**
- 한자 위에 읽기를 붙이고, 가사가 채워지는 효과를 그대로 따라갑니다.
- 사전(kuromoji) 읽기를 Google 로마자와 대조해 바로잡습니다.
- 선택하면 LLM이 노래에서 부르는 읽기로 한 번 더 보정합니다.
- 틀린 읽기는 가사에서 **오른쪽 클릭**해 고칩니다. 전체 곡, **이 곡 한정**, **이 부분 한정** 중에서 고를 수 있습니다.

**번역**
- Google 번역(키 필요 없음), OpenAI, Anthropic(Claude), Google Gemini를 지원합니다.
- LLM을 고르면 Google 번역을 먼저 보여 준 뒤 곡 전체를 문맥으로 다시 번역하고, 원하면 2차 교정까지 합니다.
- 이미 번역 언어로 된 줄은 번역하지 않습니다.

**화면**
- 모든 가사 줄을 굵게 표시하고, 배경 보컬을 더 밝게 보여 줍니다. 다른 줄의 흐림 효과는 끌 수 있습니다.
- 확장의 화면은 **한국어, English, 日本語**를 지원합니다. 처음에는 Spotify 언어를 따라가고, 「일반」 탭에서 바꿀 수 있습니다.
- 화면 언어가 한국어면 Spicy Lyrics의 설정 화면과 툴팁도 한국어로 보여 줍니다.

## 설치

Spotify **데스크톱** 앱, [Spicetify](https://spicetify.app), 그리고 Spicetify Marketplace에서 설치한 **Spicy Lyrics**가 필요합니다.

### Marketplace

**Lyrics Furigana**를 검색해 설치합니다.

### Windows (PowerShell)

```powershell
Invoke-WebRequest "https://raw.githubusercontent.com/Repturret/lyrics-furigana/release/lyrics-furigana-loader.js" -OutFile "$env:APPDATA\spicetify\Extensions\lyrics-furigana-loader.js"
spicetify config extensions lyrics-furigana-loader.js
spicetify apply
```

두 방법 중 하나만 쓰세요. 직접 설치한 것을 지우려면:

```powershell
spicetify config extensions lyrics-furigana-loader.js-
spicetify apply
```

어느 쪽이든 Spotify를 켤 때마다 최신 버전을 씁니다. 자동 업데이트를 원하지 않으면 [`lyrics-furigana.js`](./lyrics-furigana.js)를 직접 설치하세요.

## 알아 둘 것

- **가사가 외부로 전송됩니다.** 후리가나를 켜면 일본어 가사를 로마자 대조를 위해 Google에 보냅니다. 번역을 켜면 가사를 Google에, LLM을 골랐다면 해당 서비스에도 보냅니다. 사전 파일(약 18MB)은 jsDelivr에서 받습니다.
- **API 키는 이 PC의 Spotify 저장소에 암호화 없이 저장됩니다.** LLM 사용 요금은 키를 만든 계정에 청구됩니다.
- **자동 업데이트는 이 저장소 `release` 브랜치의 코드를 확인 없이 실행합니다.**

## 문제 해결

- **Spotify를 업데이트한 뒤 확장이 사라짐:** `spicetify apply`를 실행합니다. 안 되면 `spicetify backup apply`.
- **메뉴에 「Lyrics Furigana」가 없음:** 인터넷 연결을 확인하고 Spotify를 완전히 종료했다가 다시 켭니다.
- **번역이 이상한 채로 남아 있음:** 「번역」 탭의 「번역 캐시 지우기」를 누릅니다.

## 라이선스

[AGPL-3.0](./LICENSE). Spicy Lyrics의 저작권은 원저작자(Spikerko)에게 있습니다. 확장에 함께 묶인 라이브러리는 각자의 라이선스를 따릅니다: kuromoji(Apache-2.0), doublearray(MIT), async, zlibjs, @anthropic-ai/sdk(MIT).
