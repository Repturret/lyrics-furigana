# Lyrics Furigana for Spicy Lyrics

[한국어 설명](./README.ko.md)

A Spicetify extension that adds **Japanese furigana** and **lyrics translation** to the Spicy Lyrics screen in Spotify desktop. It runs on top of Spicy Lyrics without changing it, so Spicy Lyrics keeps updating as usual.

## Features

**Furigana**
- Readings above the kanji, following the way the lyrics fill in.
- Dictionary (kuromoji) readings are checked against Google's romanization.
- Optionally, an LLM corrects them to the readings actually sung.
- **Right-click** a wrong reading to fix it: for every song, **this song only**, or **this spot only**.

**Translation**
- Google Translate (no key needed), OpenAI, Anthropic (Claude) or Google Gemini.
- With an LLM, Google's translation appears first, then the whole song is translated in context, with an optional second pass.
- Lines already in the target language are left alone.

**Screen**
- Every lyric line in bold, brighter background vocals, and an option to turn off the blur on other lines.
- The interface is in **English, 한국어 or 日本語**. It follows Spotify's language until you choose one.

## Install

You need the Spotify **desktop** app, [Spicetify](https://spicetify.app) and **Spicy Lyrics** (from Spicetify Marketplace).

### Marketplace

Search for **Lyrics Furigana** and install it.

### Windows (PowerShell)

```powershell
Invoke-WebRequest "https://raw.githubusercontent.com/Repturret/lyrics-furigana/release/lyrics-furigana-loader.js" -OutFile "$env:APPDATA\spicetify\Extensions\lyrics-furigana-loader.js"
spicetify config extensions lyrics-furigana-loader.js
spicetify apply
```

Use one of the two, not both. To remove a manual install:

```powershell
spicetify config extensions lyrics-furigana-loader.js-
spicetify apply
```

Either way, the latest version is used each time Spotify starts. If you would rather not update automatically, install [`lyrics-furigana.js`](./lyrics-furigana.js) by hand instead.

## Use

Open **Lyrics Furigana** from the profile menu at the top right of Spotify.

| Tab | Contains |
| --- | --- |
| General | Furigana, translation, line blur, language |
| Translation | Target language, engine, model, API key, second pass, AI furigana correction, extra instructions, cache |
| Reading exceptions | Search, add, change, delete, import and export saved readings |

For an LLM, pick the engine in the Translation tab, enter your API key and save. With the model left empty, `gpt-4o-mini`, `claude-haiku-5-5` or `gemini-3.5-flash-lite` is used.

## Good to know

- **Lyrics are sent to other services.** With furigana on, Japanese lines go to Google for romanization. With translation on, lyrics go to Google and, if you chose an LLM, to that service too. The dictionary (about 18 MB) is downloaded from jsDelivr.
- **API keys are stored unencrypted** in Spotify's storage on your computer. LLM usage is billed to the account that made the key.
- **Automatic updates run the code on this repository's `release` branch.** Install by hand if you do not want that.

## Development

Needs [Bun](https://bun.sh).

```bash
bun install
bun run build       # writes lyrics-furigana.js
bun test src
bun run typecheck
```

| Path | Contents |
| --- | --- |
| `src/` | The extension |
| `src/engine/` | Making and drawing the readings |
| `src/translate/` | Translation and AI readings |
| `lyrics-furigana.js` | Build output |
| `lyrics-furigana-loader.js` | Loader that fetches the latest build |

Work goes to `main`. Users get the `release` branch: `git push origin main:release`.

## License

[AGPL-3.0](./LICENSE). Spicy Lyrics is by Spikerko. Bundled libraries keep their own licenses: kuromoji (Apache-2.0), doublearray (MIT), async, zlibjs, @anthropic-ai/sdk (MIT).
