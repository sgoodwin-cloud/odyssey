# Working on Odyssey

A quiz game about Greek mythology for one player of primary school age. It's a sister app to Up the Leagues.

## Read first

1. `STATUS.md`: where things stand and what's next
2. `ROADMAP.md`: the milestones
3. `DESIGN.md`: the rules of the game. It wins if anything disagrees
4. `DECISIONS.md`: why things are the way they are

During Milestone 0, also read `PORTING.md`.

## Rules

- **Privacy:** the repo is public. Never write the player's name, age, school or results in code, tests, documents, commit messages or pull requests. Say "the player". Use invented names in tests.
- **Up the Leagues is someone's real progress.** Never change its repo, database schema or browser storage.
- Every database, cache, lock and file name starts with `odyssey`.
- Work on one milestone at a time. Before starting a milestone or a new feature, check the App Development Best Practice playbook and say which lessons apply.
- If the design needs to change, update `DESIGN.md` and add a row to `DECISIONS.md` in the same piece of work.
- Question IDs never change, go or get reused once released.
- Check every question and card fact against a source before adding it.
- Raise the version in `sw.js` and `js/version.js` on every release, and list any new app file in `sw.js`.
- Run `npm test`, `npm run check` and `npm run test:browser` before every pull request.
- Ask before running anything against the real Supabase project.
- Update `STATUS.md` at the end of every session.

## Style

- UK spelling, in the app and the documents.
- In the app: short sentences and everyday words for a primary school reader. Encouraging, never babyish. No blame for wrong answers.
- Phone first. Check every new screen at phone, tablet and computer sizes.
- Plain HTML, CSS and JavaScript, with no build step or framework.
