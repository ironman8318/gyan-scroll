# Gyan Scroll

Short ideas you swipe through, in English and Hinglish. Each set is small, asks you to recall what you saw, and then ends.

Plain HTML, CSS and JavaScript. No server, no accounts, no tracking. Progress stays on the reader's device.

## Put it online

1. In the repo, open Settings, then Pages.
2. Choose "Deploy from a branch", branch `main`, folder `/docs`, and save.

GitHub's free plan only serves Pages from a public repo. The site then lives at `https://ironman8318.github.io/gyan-scroll/`.

## Change something

Edit files in `src/`, then run:

    node build.mjs https://ironman8318.github.io/gyan-scroll

This checks every idea and rewrites `docs/`. Commit both folders. When you buy a domain, use that address instead.

## Add an idea

Copy an entry in `src/ideas-1.js` or `src/ideas-2.js` and change it. The build stops if anything is missing.

- Use your own words and your own example. Never copy sentences, chapter lists or covers from a book.
- Name the source, and set `ev` honestly: `s` well supported, `m` mixed evidence, `c` classic thought, `h` historical record.
- `src.book` is the book the idea comes from. Use `src.read` when the source is a paper and you are recommending a related book.
- Diagram types are listed in `src/art.js`.

## Earn from it

Put your Amazon Associates India tag in `CONFIG.amazonTag` at the top of `src/app.js`. Amazon requires a visible disclosure on the site once links are paid, so add that line at the same time.

Research behind the product: [RESEARCH.md](RESEARCH.md). Font: Anek Latin by Ek Type, see `FONT-LICENSE.txt`.
