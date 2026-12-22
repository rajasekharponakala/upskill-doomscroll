# Upskill Scroll

Conceptual learning in a doomscroll: a full-screen vertical feed of animated concept cards, with recall quizzes and a real end to every set.

- 102 tracks, one for each roadmap listed on [roadmap.sh](https://roadmap.sh/roadmaps) (snapshot of December 2026)
- Ordered paths, including the role-based names from [KodeKloud](https://kodekloud.com/learning-paths/) with links to their labs
- 14 animated visual patterns, plain CSS, no dependencies and no build step

## Run

```sh
python3 -m http.server 8000   # then open http://localhost:8000
node --test                   # content and logic checks
```

It also opens straight from `index.html`. Any static host works.

## How the feed is designed

| Choice | Reason |
| --- | --- |
| Finite sets of about 8 concepts and recall cards, then "You're caught up" | A stopping cue in place of infinite scroll |
| Break nudges at 15, 60 and 90 minutes of visible time | Mirrors the teen prompts Meta [announced for Instagram in December 2026](https://kesq.com/money/cnn-business-consumer/2026/12/16/meta-is-making-it-harder-for-teens-to-endlessly-scroll-on-instagram/) |
| Nudges are on by default | Optional "Take a Break" was [reportedly barely used](https://www.androidauthority.com/instagram-take-a-break-3702952/) |
| Cards from one topic run together | Intended to limit rapid context switching |
| Quick recall after up to 3 cards, then spaced review (1, 3, 7, 21 days) | Retrieval practice and spacing |
| Snap scroll, progress segments, side action rail, double-tap to save | Familiar short-video interactions |

These are design choices informed by news coverage and general learning research. Nothing here has been tested with learners.

## Add content

Cards live in `js/data/*.js`, one per line:

```
title ~ pattern ~ label;label;label ~ explanation ~ question ~ right answer ~ wrong answer
```

A title starting with `!` shows the "2027 update" badge. Patterns are listed in `js/viz.js`. Run `node --test` after editing.

## Credits

Track names follow roadmap.sh. Card text and visuals are original and were written with AI help, so check facts before relying on them. No course content from roadmap.sh or KodeKloud is copied. Not affiliated with roadmap.sh, KodeKloud, Meta or Instagram.
