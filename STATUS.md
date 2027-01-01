# Odyssey: current state

Update this at the end of every session. Keep it short, and replace old text instead of adding to it.

**Last updated:** 1 January 2027
**Version:** 0.4.0
**Milestone:** 1, first of two releases live. Card pictures and questions from Milestone 2 started early

## Where things are

The app is live at https://sgoodwin-cloud.github.io/odyssey/.

Version 0.2.0 has the Greek look, the captain's name, laurels, and Hydra heads with their den. The 23 new Level 1 questions are in, so all four mythology topics can be played. Their facts have been checked against Wikipedia. Stops only use Level 1 until there is a map, so its 40 questions start to repeat after four stops.

Sync is switched off in `js/online-config.js`. Leave it off until the `odyssey` schema exists.

Version 0.3.0 adds a Cards tab with the 12 Sea of Crete cards. Zeus, Hera, Athena, Cerberus and the Minotaur have pictures, and the other seven show a placeholder. Cards can't be earned yet and have no stories.

Version 0.4.0 adds the last 47 mythology questions for Sea 1, so every topic has 10 at Levels 1 to 3. It also adds 40 at Level 4, 10 for each topic, for the hard stops in Sea 2. All their facts have been checked against Wikipedia. None of them will be asked until Milestone 2 adds the map. Sea 2 still needs 10 more for each topic at Levels 2 and 3, which is 80 in all.

## Next step

The second release of Milestone 1: the database schema, the player's login and sync. The care needed is listed under Sync in `DESIGN.md`. Show a parent `supabase/odyssey.sql` before running it.

Messages about sync, such as being signed out, only show in Settings. Before switching it on, show the ones that matter on the Voyage tab too.

## Waiting on a parent

- Reading the new questions, then merging the pull request for version 0.4.0
- Pictures for Poseidon, Hades, Hermes, the Hydra, Theseus, Ariadne, and Daedalus and Icarus
- Creating the player's login, for the second release

## Known problems

None yet.
