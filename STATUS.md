# Odyssey: current state

Update this at the end of every session. Keep it short, and replace old text instead of adding to it.

**Last updated:** 1 January 2027
**Version:** 0.5.0
**Milestone:** 1, first of two releases live. Card pictures and questions from Milestone 2 started early

## Where things are

The app is live at https://sgoodwin-cloud.github.io/odyssey/.

Version 0.2.0 has the Greek look, the captain's name, laurels, and Hydra heads with their den. The 23 new Level 1 questions are in, so all four mythology topics can be played. Their facts have been checked against Wikipedia. Stops only use Level 1 until there is a map, so its 40 questions start to repeat after four stops.

Sync is switched off in `js/online-config.js`. Leave it off until the `odyssey` schema exists.

Version 0.3.0 adds a Cards tab with the 12 Sea of Crete cards. Zeus, Hera, Athena, Cerberus and the Minotaur have pictures, and the other seven show a placeholder. Cards can't be earned yet and have no stories.

Versions 0.4.0 and 0.5.0 add all the questions for Seas 1 and 2. Every mythology topic now has 10 at Level 1, 20 at Level 2, 20 at Level 3 and 10 at Level 4. Their facts have been checked against Wikipedia. Everything above Level 1 waits until Milestone 2 adds the map.

## Next step

The second release of Milestone 1: the database schema, the player's login and sync. The care needed is listed under Sync in `DESIGN.md`. Show a parent `supabase/odyssey.sql` before running it.

Messages about sync, such as being signed out, only show in Settings. Before switching it on, show the ones that matter on the Voyage tab too.

## Waiting on a parent

- Reading the new questions, then merging the pull request for version 0.5.0
- Pictures for Poseidon, Hades, Hermes, the Hydra, Theseus, Ariadne, and Daedalus and Icarus
- Creating the player's login, for the second release

## Known problems

None yet.
