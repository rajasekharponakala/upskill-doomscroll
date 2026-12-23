# Upskill Scroll

Conceptual learning in a doomscroll: an Android app (and web app) with an endless vertical feed of animated concept cards, recall quizzes, XP, streaks and rewards.

- 109 tracks: one for each roadmap on [roadmap.sh](https://roadmap.sh/roadmaps) (snapshot of December 2026), plus 7 of our own on system design, architecture and leadership
- Ordered paths, including the role-based names from [KodeKloud](https://kodekloud.com/learning-paths/) with links to their labs
- 525 concept cards in 17 animated patterns (pipelines, chats, races and more), each with a spoken hook and word-lit captions
- Voiceover by [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0), generated ahead of time and bundled, so it works offline
- **▶ Watch** on any topic plays all its concepts in order and ends on a recap
- No dependencies and no build step for the web app

## Android

Needs JDK 17 or newer and the Android SDK (platform 36); set `ANDROID_HOME` or open `android/` in Android Studio.

```sh
cd android
./gradlew assembleDebug    # app/build/outputs/apk/debug/app-debug.apk
```

The app is a small native shell around the web app, which is copied into the APK at build time. It asks only for vibration, has no internet permission and keeps progress on the device. This is a debug build: publishing to Play needs your own signing key.

Native shell tests run on [Robolectric](https://robolectric.org): `./gradlew testDebugUnitTest`. Its WebView is a stub that renders nothing (the [simulator](https://robolectric.org/simulator/) shows a blank screen for this app), so check screens and animations in a browser or on a device.

## Web

```sh
python3 -m http.server 8000   # then open http://localhost:8000
node --test                   # content, narration and game logic
```

It also opens straight from `index.html`. Any static host works.

## How the feed is designed

| Hook | How it works |
| --- | --- |
| Endless feed | Autoplay moves to the next card; clearing a set loads the next one |
| Speed bonus | +10 XP for a right answer inside 8 seconds |
| Hooks and sound | A spoken opener per card, sound effects, sparks |
| XP and levels | 10 XP per concept (held on screen for a moment), more for recall |
| Combos | Consecutive right answers pay up to 3x |
| Streak and daily goal | Consecutive days, and a 100 XP ring |
| Variable rewards | One concept in six pays double; each set ends in a chest of 15 to 100 XP |
| Feedback | Haptics, confetti, XP pops, shake on a miss, badges |
| Retention | Spaced review after 1, 3, 7 and 21 days |
| Guard rail | Break nudges at 15, 60 and 90 minutes of visible time (`js/app.js`, `nudges`) |

Motion follows the values published in [jakubkrehel/skills](https://github.com/jakubkrehel/skills) (MIT): 0.96 press scale, 100ms stagger, concentric radii. No code from it is included. None of this has been tested with learners.

## Voice and reels

```sh
cd tools && npm install
node voice.mjs          # voice any new lines, then rebuild js/data/voice.js
node reel.mjs docker 3  # vertical 1080x1920 video of a topic's first 3 cards, in tools/reels/
```

Reels are rendered with [HyperFrames](https://github.com/heygen-com/hyperframes) and need FFmpeg and Chrome.

## Add content

Cards live in `js/data/*.js`, one per line:

```
title ~ pattern ~ label;label;label ~ explanation ~ question ~ right answer ~ wrong answer
```

Captions and hooks for the first cards live in `js/data/steps.js` and `hooks.js`. Cards in `more.js` carry them inline as two extra `~` fields. The system design walkthroughs are animated architecture maps, described step by step in `js/data/walk.js`. One caption per label (two for `compare`). After editing, run `node voice.mjs`.

A title starting with `!` shows the "2027 update" badge. Patterns are listed in `js/viz.js`. Run `node --test` after editing.

## Credits

Track names follow roadmap.sh. Card text and visuals are original and were written with AI help, so check facts before relying on them. No course content from roadmap.sh or KodeKloud is copied. Not affiliated with roadmap.sh, KodeKloud, Meta or Instagram.
