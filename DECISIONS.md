# Odyssey: decisions log

Add a row for every decision that changes the design, newest at the bottom.

When a decision would help other apps, add an indented line under the table: `- Lesson: <the rule in general terms, no app-specific names>`. Most decisions don't need one. Claude checks the App Development Best Practice playbook before implementing a new feature or starting a new milestone.

## Decisions

| Date | Decision | Why |
|---|---|---|
| 25 Dec 2026 | Voyage theme, ending at Mount Olympus | Fits the player's interest, and new subjects can be new islands |
| 25 Dec 2026 | Greek mythology only at first | It's what the player already enjoys |
| 25 Dec 2026 | Reuse the Up the Leagues quiz and rematch system | It's already built and working well |
| 25 Dec 2026 | No going backwards, and every stop earns something | Harder stops should feel like progress, even when they go badly |
| 26 Dec 2026 | Space is the first subject beyond mythology | The player already likes it, it's part of primary science, and the planets link to the gods |
| 30 Dec 2026 | Copy the Up the Leagues code once, with no shared library | A shared library would mean a change to one app could break the other |
| 30 Dec 2026 | Sync moves from Milestone 3 to Milestone 1 | It's now built and in use in Up the Leagues, and renaming the saved records is much easier before there is any progress to keep |
| 30 Dec 2026 | The player gets the app at Milestone 2, with Sea 2's questions already written | The Up the Leagues player got through content faster than it was written |
| 30 Dec 2026 | The two-week pause moves to after Milestone 3 | One sea is only nine sittings, which is too short for a fair trial |
| 30 Dec 2026 | Card rewards for the Hydra come when a head is stunned, not sealed | Sealing takes at least 16 days, too long to wait for a card from the first sea |
| 30 Dec 2026 | The captain's name stays on the device | The online copy never needs the player's real name |
| 30 Dec 2026 | Card art is simple silhouettes | It suits the pottery look, and every sea needs 12 cards |
| 30 Dec 2026 | Phone first, with tablet and computer fully supported | A phone is the most likely device, but all three may be used |
| 30 Dec 2026 | The 23 missing Level 1 mythology questions move from Milestone 2 to the start of Milestone 1 | A stop needs 10 questions in one topic at one level, and no mythology topic had that |
| 30 Dec 2026 | Sync is copied across but switched off in one place | The app can't reach the online copy until its own schema exists, and the sync tests still run |
| 30 Dec 2026 | The captain's name is on a list of settings that never leave the device | One list covers backups and sync, so neither can include it by mistake |
| 30 Dec 2026 | Milestone 1 comes in two releases, with the database second | The game can be tried before anything touches the shared project |
| 30 Dec 2026 | Space stops leave the main run until Urania's Isle. Their Hydra heads come back in the den | Mythology now has enough questions, and space was only standing in |
| 30 Dec 2026 | Backups, signing in and updates move to a Settings tab | The player's screen only shows things to play |
| 30 Dec 2026 | How to say a name shows after answering, not before | It could give the answer away |
| 1 Jan 2027 | Card art is black figures with fine cream lines, not plain silhouettes | The first five pictures look this way and work well as a set |
| 1 Jan 2027 | A Cards tab shows every card before any can be earned, with placeholders for missing pictures | The art can be seen in the game now. Earning cards still comes in Milestone 2 |

## Inherited lessons

From the [App Development Best Practice playbook](https://claude.ai/artifact/QLZmKS823gih7q4q2w27Zz), which has the rest:

- Start simple and grow gradually; real use shows what matters next.
- Never copy code into the docs, so there's only one copy of it.
- Share one Supabase project between small apps, with a schema each.
- Never delete the user's data outright; make it reversible.
- Make the device the source of truth, so nothing waits on the network.
- Keep two timestamps when syncing: device edit time decides which edit wins, server received time is the cursor for pulling changes.
- Keep every colour in one set of CSS variables, with about five colour groups.
- Check app icons against well-known logos.
- Never let the page itself scroll on iPhone; use a full-height shell with one inner scrolling area.
- Add `[hidden] { display: none !important; }` from the start.
- Change the service worker's cache version on every release, and offer "Update" only on an app that was already installed.
- Make "Check for update" compare against a cache-busted copy, because GitHub Pages can serve the old file for up to 10 minutes.
- Wait for saves to finish before reloading in browser tests.

From the Up the Leagues decisions log:

- Prefix every database, cache and saved setting with the app's name, and only clear your own, because apps on the same web address share storage.
- When a rule changes, mark new records with it and let anything already under way finish under the old one.
- Work out scores and progress from saved records instead of storing running totals.
- Let the server settle clashes and send back the winner, so every device ends up with the same answer.
- Keep an app's sign-in in its own named database, because apps on one web address can otherwise sign each other out.
- In a project shared between apps, list which logins may use each app.
