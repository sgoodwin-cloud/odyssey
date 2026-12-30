# Odyssey: current state

Update this at the end of every session. Keep it short, and replace old text instead of adding to it.

**Last updated:** 30 December 2026
**Version:** 0.1.0
**Milestone:** 0, built and waiting to go live

## Where things are

The Up the Leagues code has been copied and renamed, and the football and league parts have gone. The start screen and wording are plain stand-ins until Milestone 1. All 80 starter questions are in `packs/`, and their facts have been checked against Wikipedia.

Only space stops can be played so far. A stop needs 10 questions in one topic at one level, and no mythology topic has that yet.

Sync is switched off in `js/online-config.js`. Leave it off until the `odyssey` schema exists.

## Next step

Go live, then delete `PORTING.md` and start Milestone 1. Its first job is the 23 missing Level 1 mythology questions. Section 5 of `PORTING.md` also covers the database, so move anything still needed into `DESIGN.md` first.

## Waiting on a parent

- Merging the Milestone 0 pull request
- Making the repo public and turning on GitHub Pages
- A quick look at the app on a real iPhone, as the tests only imitate one
- Creating the player's login, during Milestone 1

## Known problems

None yet.
