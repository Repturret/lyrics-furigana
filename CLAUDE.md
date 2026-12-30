# CLAUDE.md

A Spicetify extension that runs inside Spotify desktop, on top of Spicy Lyrics.

## Commands

```bash
bun run build       # writes lyrics-furigana.js, which is committed
bun test src
bun run typecheck
```

## Releasing

Work goes to `main`. Users get the `release` branch: the loader downloads `lyrics-furigana.js` from it, and `manifest.json` sends the listing there for the loader, the readme and the preview. Build and test before pushing either.

To release, once `main` has been tried in Spotify:

```bash
git push origin main:release
```

`release` only moves forward; never commit to it directly. The listing reads `manifest.json` itself from `main`, so a change to it shows as soon as it is pushed there.

`src/engine/`, `src/translate/`, `src/settings.ts` and `src/exceptions.ts` are also used by the Android app, so they must not depend on Spicetify beyond `Spicetify.LocalStorage`.

Keys under `SpicyFurigana:` hold users' saved settings and readings. Do not rename them.

## Comments

This repo is public. Comments, commit messages and docs say what the code does and why, never where the idea or implementation came from, and name no other projects used as references. Names that are part of real behaviour are fine.
