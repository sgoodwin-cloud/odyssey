# Starting from Up the Leagues

Used once, in Milestone 0. Sections 1 to 4 are done. Delete this file when that milestone is finished, once section 5 has been carried into Milestone 1.

**Source:** https://github.com/sgoodwin-cloud/up-the-leagues, v0.13.0, commit `b8d4d8e`. If it has moved on, use the latest version and look through what changed.

Copy the files without the git history. **Never change the Up the Leagues repo or its database schema from this project.**

## 1. Rename first, before running anything

Both apps share one web address, `sgoodwin-cloud.github.io`, and so one storage area in the browser. An app that still uses the old names would open the real Up the Leagues progress.

| Where | Now | Change to |
|---|---|---|
| `js/engine/store.js` | Database `up-the-leagues` | `odyssey` |
| `js/engine/backup.js` | App name `up-the-leagues` | `odyssey` |
| `sw.js` | Cache prefix `up-the-leagues-` | `odyssey-` |
| `js/sync.js` | Lock `up-the-leagues-online` and a backup file name | `odyssey-online`, `odyssey-...` |
| `js/backup.js` | Backup file name and a message | `odyssey-...` |
| `js/online.js` | Schema `up_the_leagues` | `odyssey` |
| `manifest.webmanifest` | ID and names | `/odyssey/`, `Odyssey` |
| `index.html` | Title, home-screen label, heading | `Odyssey` |
| `package.json`, `package-lock.json` | Package name | `odyssey` |
| `tools/serve.mjs` | Base path | `/odyssey/` |
| `supabase/up-the-leagues.sql` | File name and every schema name | `supabase/odyssey.sql`, `odyssey` |
| `tests/` | Names and paths in the helpers and browser tests | To match |

Then search the whole repo for `up-the-leagues`, `up_the_leagues` and `Up the Leagues`. The only ones left should be in these documents.

Until the new schema exists, leave sync switched off so the app can't call the old one.

## 2. What to keep, change and replace

| Part | Files | Plan |
|---|---|---|
| Hydra rules | `engine/rematches.js` | Keep |
| Choosing questions, dates, topic knowledge, answers | `engine/pick.js`, `dates.js`, `form.js`, `answers.js` | Keep |
| Quiz flow | `engine/match.js`, `match.js` | Keep the flow. Replace win, draw and defeat with laurels |
| Names | `engine/names.js`, `club.js` | Adapt for naming the captain |
| Saving and backups | `engine/store.js`, `engine/backup.js`, `backup.js` | Keep. Change the record kinds (below) and start again at version 1 |
| Sync and sign-in | `sync.js`, `online.js`, `online-config.js`, `engine/clubs.js` | Keep. The project address and publishable key stay the same |
| Installing and updating | `install.js`, `update.js`, `version.js`, `sw.js` | Keep. Start at version 0.1.0 with a new file list |
| Loading packs, small helpers | `packs.js`, `element.js`, `tabs.js` | Keep |
| Home screen | `game.js`, `app.js` | Rework |
| Seasons | `engine/season.js`, `season.js`, `season-plan.js` | Replace with a new sea module. `levelFor` is worth keeping |
| League table | `engine/league.js`, `table.js` | Remove |
| Football words | `theme/football.js` | Replace with a Greek theme file |
| Styles | `css/theme.css`, `css/app.css` | New colours. Keep the layout shell, but rework the screens for phone first, as Up the Leagues was designed mainly for a computer |
| Icons | `icons/` | New |
| Question packs | `packs/` | Remove them all |
| Checks and tests | `tools/`, `tests/`, `.github/`, `playwright.config.mjs` | Keep. Remove the tests for parts that have gone |

## 3. Record kinds

Rename these before anything is saved.

| Up the Leagues | Odyssey | Notes |
|---|---|---|
| `answers` | `answers` | Its `matchId` becomes `stopId`, and its `mode` becomes `stop`, `battle` or `den` |
| `matches` | `stops` | Also holds monster battles |
| `seasons` | `seas` | No relegation |
| `settings` | `settings` | `club-name` becomes `captain-name`, which must stay on the device |
| None | `cards` | One record for each card chosen. The ID comes from the stop or head that earned it, so two devices can't both claim one |

The same names appear in the database: the list of allowed kinds, the `replaces` function that settles clashes, and the `results` view. A card choice, like an answer, never changes once saved.

## 4. Question packs

- Convert `QUESTIONS.md` using the instructions at the top of it, then run the pack checker.
- In `tools/check-packs.mjs`, change the allowed groups from `school` and `football` to `myth` and `space`. Allow the optional `say` field.
- A match keeps its Hydra heads within its own group already, so space and mythology will stay apart without extra work.

## 5. Things that need care

- **Supabase:** the shared project holds other personal data. Add the new schema only. Show a parent the SQL before running it, and test that each app's logins can't read the other's records.
- **Exposed schemas:** the new schema also has to be added to the project's list of exposed schemas before the app can reach it. Add it to the list, and don't replace what's there.
- **Tests:** the database tests run a pretend Supabase project, so they never touch the real one. Keep it that way.
