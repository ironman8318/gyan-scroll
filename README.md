# Gyan Scroll

Short ideas you swipe through, in English and Hinglish. Each set is small, asks you to recall what you saw, and then ends.

Plain HTML, CSS and JavaScript. No server, no accounts, no tracking. Progress stays on the reader's device.

## Put it online

1. In the repo, open Settings, then Pages.
2. Set Source to "GitHub Actions".

Every push to `main` then publishes the `docs/` folder, using `.github/workflows/pages.yml`.

GitHub's free plan only serves Pages from a public repo. The site then lives at `https://ironman8318.github.io/gyan-scroll/`.

## Change something

Edit files in `src/`, then run:

    node build.mjs https://ironman8318.github.io/gyan-scroll

This checks every idea and rewrites `docs/`. Commit both folders. When you buy a domain, use that address instead.

## Add an idea

Copy an entry in any `src/ideas-*.js` file and change it. The build stops if anything is missing.

- Use your own words and your own example. Never copy sentences, chapter lists or covers from a book.
- Name the source, and set `ev` honestly: `s` well supported, `m` mixed evidence, `c` classic thought, `h` historical record.
- `src.book` is the book the idea comes from. Use `src.read` when the source is a paper and you are recommending a related book.
- Diagram types are listed in `src/art.js`.

## Add a video

Every video also needs a closing line in `ENDINGS` (in `src/stories.js`).

Put `src/video/en/<idea id>.mp4` (vertical, 720 x 1280) and a `.jpg` of the same name in place, then build. The card becomes a video by itself. Use `src/video/hi/` for Hinglish. Keep the bottom 12% of the picture empty, because the buttons sit there. The scripts that drew the first six are in `tools/reels/`.

## Add a story

Stories live in `src/stories.js`: one picture and one or two short lines per tap, one question in the middle, then the point, what is behind it and something to try. Pictures go in `src/img/stories/` as `.webp`. Retell old stories in our own words and name every source. The build checks both languages and every picture.

## Earn from it

Put your Amazon Associates India tag in `CONFIG.amazonTag` at the top of `src/app.js`. Amazon requires a visible disclosure on the site once links are paid, so add that line at the same time.

Research behind the product: [RESEARCH.md](RESEARCH.md). Fonts: DM Sans and Source Serif 4, both under the SIL Open Font License, see `FONT-LICENSE.txt`.

## Full-screen reels (the front door)

The home page sends people to `reels/` until they have watched every reel, then opens Today. A new reel brings them back. To add a reel: add its captions (English, Hinglish, and the Hindi script for the voice) to `reels.json`, draw a scene in `scenes.js`, say what each caption changes in `PLAY` in `reels.js`, then run `python tools/reel-voice.py <model> <voices>` and `node build.mjs <site>`. The build stops if captions, scenes or recordings do not match.
