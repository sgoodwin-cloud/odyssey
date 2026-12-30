# Odyssey

A Greek mythology quiz game. Each quiz is a stop on a voyage across the ancient world.

Once GitHub Pages is on, play it at https://sgoodwin-cloud.github.io/odyssey/.

Start with [STATUS.md](STATUS.md), then [DESIGN.md](DESIGN.md). The questions are in `packs/`.

The app has no build step. To try it on a computer with Node 22, run `node tools/serve.mjs`. Run `npm ci` once, then `npm test` runs the tests, `npm run check` checks the question packs and the offline file list, and `npm run test:browser` tests the app in a browser.
