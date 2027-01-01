# Odyssey: design spec

**Status:** ready to build
**Built from:** Up the Leagues v0.13.0 (commit `b8d4d8e`)
**Last updated:** 1 January 2027

This is the single source of truth for what the app does. Update it when a decision changes, and never paste app code into it. What to build next is in `ROADMAP.md`, the reasons behind decisions are in `DECISIONS.md`, and where things stand is in `STATUS.md`.

Items marked **[Trial]** are starting values to check against real play.

## 1. What it is

A quiz game where knowing your Greek myths sails a ship across the ancient world. The player is the captain. Each quiz is a stop at an island, each sea ends with a monster, and the voyage finishes at Mount Olympus.

It should:

- feel like an adventure through the myths, with quizzes as the way to move forward
- turn wrong answers into something to win back later
- teach new stories, as well as testing the ones already known
- leave room for school subjects later, without making them feel like a toll

It starts with Greek mythology only. Space is the first subject to join it.

**Player:** one player of primary school age. Sessions are short: one stop should take about five minutes.

## 2. How it differs from Up the Leagues

| Up the Leagues | Odyssey | What changes |
|---|---|---|
| Club | Ship and captain | Words and art |
| Division and season | Sea | Shorter, and never goes backwards |
| Match | Stop at an island | Same 10-question quiz, different scoring |
| Rematches and training | Hydra heads and the Hydra's Den | Same rules, new theme |
| Squad ratings | Knowledge of each topic | Same rules, five subjects |
| Cup (planned) | Monster at the end of each sea | New |
| Club funds (planned) | Drachmas | Same idea |
| Nothing similar | Myth cards | New, and the main reward |

**Left out on purpose:** the league table, relegation, friendlies, defeats and the captain bet. Also left out, as before, are speed bonuses, streaks that reset, leaderboards and choosing the difficulty.

## 3. Stops

- A stop is 10 multiple-choice questions on one topic, with four options, shuffled each time.
- There is no timer.
- After each answer, the app shows whether it was right, the correct answer and a short explanation. The player continues when ready.
- Leaving partway saves the place. A finished stop can't be replayed.
- New questions come first, then the ones seen longest ago.
- Every stop is labelled Easy, Medium or Hard, on the map and throughout the quiz.

### Laurels

| Score | Laurels | Message |
|---|---|---|
| 8 to 10 | 3 | Fair winds! |
| 5 to 7 | 2 | Steady sailing |
| 0 to 4 | 1 | Rough seas, but you made it |

Every finished stop earns at least one laurel, so a hard one still moves the ship forward.

### Topics

| Subject ID | Topic | Covers |
|---|---|---|
| `gods` | Gods and goddesses | Olympians, Titans, symbols and family ties |
| `monsters` | Monsters and creatures | Beasts, giants and magical animals |
| `heroes` | Heroes and quests | Heracles, Perseus, Jason, Odysseus, the Trojan War |
| `tales` | Myths and tales | Stories with a lesson, the Underworld, transformations |
| `space` | Space and the solar system | Urania's Isle only (section 5) |

## 4. Seas

A sea is eight stops and a monster: four easy stops, two medium and two hard.

| Leg | Stops | Difficulty |
|---|---|---|
| 1 | 2 | Easy |
| 2 | 2 | Medium |
| 3 | 2 | Easy |
| 4 | 2 | Hard |
| 5 | 1 | Monster |

- Both islands in a leg have the same difficulty, and the player picks which to visit first. That gives a real choice without letting anyone avoid the hard ones.
- Each mythology topic appears twice: once easy and once harder. The two topics that are medium in one sea are hard in the next.
- The stops are worked out from the sea's number, so the same sea is the same on every device.

**Before there is a map** (Milestone 1), stops take the four topics in turn, always Easy. They are saved without a sea, so they count towards the Hydra and topic knowledge but never towards a sea.

### Reaching the monster

**[Trial]** The monster appears at 14 laurels. A player who finishes all eight stops with fewer is blown off course to an extra medium island, in a topic that hasn't had a medium one yet. After two extra islands the monster appears whatever the total. No one ever restarts a sea.

### The seas

Questions have a level from 1 to 10, and each sea covers three levels.

| Sea | Monster | Easy | Medium | Hard |
|---|---|---|---|---|
| 1. Sea of Crete | The Minotaur | Level 1 | Level 2 | Level 3 |
| 2. The Gorgon Isles | Medusa | Level 2 | Level 3 | Level 4 |
| 3. Andromeda's Coast | Cetus, the sea monster | Level 3 | Level 4 | Level 5 |
| 4. The Narrow Strait | Scylla | Level 4 | Level 5 | Level 6 |
| 5. The Burning Sea | Typhon | Level 5 | Level 6 | Level 7 |

Beating Typhon opens Mount Olympus, the grand finale. More seas can use Levels 8 to 10.

If a level has fewer than 10 usable questions in a topic, the stop uses the nearest lower level that has enough. This is a safety net, not a plan: a sea shouldn't open until its questions are ready.

**Weaker topics:** the Up the Leagues rule stays. Once a topic has at least 10 answers, getting fewer than half of the last 20 right drops its questions by one level, never below Level 1. They return to normal at 70%.

## 5. Urania's Isle

The first island beyond mythology is about space and the solar system, hosted by Urania, the Muse of astronomy. It opens once the Minotaur is beaten.

- It sits off the main route and is always optional. The voyage never depends on it.
- It has three stops, played in order: Easy, Medium and Hard, using Levels 1 to 3.
- Stops here earn drachmas and cards. Their laurels are counted separately and don't bring the monster closer.
- It has its own set of planet cards. Each pairs a planet with its god, such as Mars with Ares, so it adds to the mythology collection too.
- Wrong answers grow Hydra heads as usual. They come back on Urania's Isle or in the Hydra's Den, not at mythology stops.

More stops can be added with new packs. If it proves popular, it can grow into a sea of its own.

## 6. Monsters

- A monster battle is 10 questions mixing all four mythology topics: five from earlier stops in this sea and five new ones, medium and hard.
- Each right answer lands a blow. **[Trial]** Six blows win.
- Losing means retreating to the ship. The player can try again the next day, with nothing lost and a fresh mix of questions.
- Winning opens the next sea and earns the monster's gold card.

Bringing back earlier questions rewards paying attention to the explanations, and makes the battle winnable for someone who has learned from the sea.

**Is six about right?** In a rough simulation, a player getting about 90% of easy, 55% of medium and 45% of hard questions right won first time in about 8 out of 10 battles. At seven blows that fell to under 6 in 10. A player getting 65%, 45% and 35% won about half the time and needed around two tries. It assumes questions seen before are answered better the second time.

## 7. The Hydra: learning from mistakes

This is the most important learning feature, so it is in the first version. The rules are the rematch rules from Up the Leagues, unchanged.

1. A question answered wrong grows a Hydra head.
2. The head comes back at least 2 days later, counting dates and not hours.
3. Right that time: the head is **stunned**, and returns once more at least 14 days later.
4. Right again: the neck is **sealed**, and the question is mastered.
5. Wrong at any stage: the player sees the explanation again and the head goes back to step 2.

**Where heads appear**

- **At stops:** up to 3 of the 10 questions, clearly labelled. A mythology head can turn up at any mythology stop, whatever its topic.
- **In the Hydra's Den:** an optional session of up to 10 heads that are due, at most once a day.

Sealing a neck earns drachmas but no laurels, so there's no reason to get things wrong on purpose. In a monster battle, a head that isn't due yet can appear, but a right answer there doesn't count towards sealing it.

## 8. Rewards

### Myth cards

- Each card has a picture, a story of three or four sentences, and links to related cards.
- Finishing a stop offers three cards face up, and the player keeps one. The rest go back for next time.
- There are no random packs, no duplicates and nothing to buy.
- Each sea has 12 cards: one for each of the eight stops, three for the first three Hydra heads stunned, and the monster's gold card.
- Any cards left over when the monster is beaten join the choices in the next sea, so none can be missed for good.
- Cards fill a collection book. The gods also fill in a **family tree**, which starts as blank outlines.

**Before cards can be earned** (until Milestone 2), the Cards tab shows all 12 cards for the Sea of Crete, with just a picture and a name. A card with no picture yet shows a placeholder.

**Cards teach as well as reward.** Some stories contain answers to questions in later stops, so reading them pays off.

**Cards for the Sea of Crete**

| Card | Type | Links to |
|---|---|---|
| Zeus | God | Hera, Poseidon, Hades, Athena, Hermes |
| Hera | God | Zeus |
| Poseidon | God | Zeus, Hades, the Minotaur |
| Hades | God | Zeus, Poseidon, Cerberus |
| Athena | God | Zeus |
| Hermes | God | Zeus |
| Cerberus | Monster | Hades |
| The Hydra | Monster | Cerberus |
| Theseus | Hero | Ariadne, the Minotaur |
| Ariadne | Hero | Theseus, Daedalus and Icarus |
| Daedalus and Icarus | Tale | The Minotaur, Ariadne |
| The Minotaur | Gold card | Theseus, Ariadne, Daedalus and Icarus |

### Gifts from the gods

| Gift | What it does |
|---|---|
| Athena's owl | Removes two wrong answers |
| Ariadne's thread | Gives a second try after a wrong answer |
| Hermes' sandals | Swaps the question for another |

- One gift can be used per stop. Gifts are earned from monsters and by sealing necks.
- They can't be used on Hydra heads or in monster battles.
- If the first try was wrong, the question still grows a head, even if the second try scores.

### Ship and patron god

- **Patron god:** picked at the start from six (Athena, Artemis, Apollo, Poseidon, Hermes and Aphrodite), setting the ship's emblem and colours. It never affects the questions and can be changed at any time.
- **Ship:** drachmas buy sails, figureheads, hull colours and crew. These only change how the ship looks. Nothing ever costs real money.

| Event | Drachmas |
|---|---|
| Finishing a stop | 20 |
| Each laurel | 20 |
| Sealing a neck | 10 |
| Beating a monster | 200 |

## 9. Look, words and reading level

- **Look:** inspired by Greek pottery, with black figures on terracotta, cream and deep sea blue. Cards use black figures with fine cream lines on plain terracotta, and the monster's gold card adds gold. All art is original.
- **Monsters** should be dramatic but not gory. Battles are about outwitting them.
- **Reading level:** short sentences and everyday words. Explain any unusual word where it's used.
- **Names:** Greek names are hard to read, so a question or card can carry an optional `say` field, such as "Cronus: KROH-nuss". It shows after the question is answered, so it never gives the answer away. Check each one before adding it.
- **Greek names, not Roman:** Heracles rather than Hercules, with the Roman name in the explanation where it helps.
- **Content:** keep the myths suitable for a primary school library. Leave out the sexual and most violent parts.
- **Screens:** four tabs. Voyage is for playing, Cards shows the myth cards, Topics shows how well each one is known, and Settings holds the captain's name, backups, signing in and updates, so the player's screen stays clear.
- **The Hydra** in its den grows a neck for each head still to beat, up to seven.
- **Difficulty** is always shown with a word as well as a colour.

## 10. Technical approach

An installable web app on GitHub Pages, in plain HTML, CSS and JavaScript with no build step. It works offline after the first load.

- **Phone first.** Design every screen for a phone held upright, then make it work on a tablet and a computer. The player is most likely to use a phone but may use all three, so none of them is optional.
- The map scrolls up the screen as the ship sails on, starting from the harbour at the bottom. Wider screens show more of the sea around it, not a different map.
- Everything works by tap, click or keyboard. Nothing depends on hovering or on small tap targets.
- On a phone, add the app to the home screen before playing. An iPhone's home-screen app and Safari keep separate progress until each is signed in.
- Start as a one-off copy of Up the Leagues, then let the two apps go their own ways.
- Keep three things separate, as Up the Leagues does: the **engine** (stops, seas, Hydra, saving), the **theme** (words, art, colours) and the **question packs** (data only).

### Question packs

JSON files, one per subject and level, such as `packs/gods-level-1.json`. `packs/index.json` lists every pack with its subject, group, level and question count. Groups are `myth` and `space`, with `school` added when it's needed.

- The format is the same as Up the Leagues, plus the optional `say` field.
- IDs never change, go or get reused, because the player's history depends on them.
- The pack checker must pass before every release.

**Questions so far**

| | Level 1 | Level 2 | Level 3 | Level 4 | Total |
|---|---|---|---|---|---|
| Mythology | 40 | 40 | 40 | 40 | 160 |
| Space | 10 | 10 | 10 | 0 | 30 |

**Mythology questions needed, across the four topics**

| | Each topic | Total | Still to write |
|---|---|---|---|
| Sea 1: Levels 1 to 3 | 10 at each level | 120 | 0 |
| Sea 2: more at Levels 2 and 3 | 10 more at each level | 80 | 80 |
| Sea 2: Level 4 | 10 | 40 | 0 |

Space has enough for Urania's Isle.

**Have the next sea's questions ready before the player gets there.** In Up the Leagues the player reached the fourth division within days, before its harder questions had been written.

### Writing questions

1. Read recent results from the online copy, or from a backup file.
2. Draft a pack aimed at weak topics and levels running low.
3. **Check every fact against a source before the pack goes in**, not afterwards. Up the Leagues needed several correction releases.
4. Run the pack checker.
5. A parent reviews the pack before it goes live.

Where versions of a myth disagree, avoid the question or word it as "in the best-known story". Avoid questions whose answer appears in another question at the same level and topic.

### Card pictures

Each picture is a 640-pixel square WebP with no hidden photo details, saved as `cards/<id>.webp`. The list of cards is in `js/theme/cards.js`, and how to add a picture is explained at the top. To replace a picture, save the new one under the same name and raise the version.

### Saved data

- Everything is saved on the device first. Playing never waits for the internet.
- These records are saved: each answer, each stop or battle, each sea, each card chosen, and settings such as the patron god.
- Laurels, drachmas earned, topic knowledge and Hydra heads are worked out from those records, never stored as running totals.
- Backup files can be saved and loaded. Loading one only ever adds.

### Sync

Copied from Up the Leagues, where it is built and in use. It has its own schema, `odyssey`, in the same shared Supabase project, and its own list of allowed logins.

- The player has a separate login for this app.
- The server settles any clash between devices and sends back the winner.

| Clash | What counts |
|---|---|
| The same stop played on two devices | The first one finished, for laurels. All the answers count for the Hydra and topic knowledge |
| The same question answered twice in one stop | The answer that got online first. The score is corrected to fit |
| A card chosen twice for the same stop | The choice that got online first |
| The same sea started twice | The earliest start |
| Settings changed on both | The latest change |

- Test that this login can't read anything else in the project, and that logins for other apps can't read this.
- The shared project holds other personal data. Add the new schema only, and show a parent the SQL before running it.
- The schema also has to be added to the project's list of exposed schemas before the app can reach it. Add it to the list, and don't replace what's there.
- The database tests run a pretend Supabase project, so they never touch the real one. Keep it that way.

### Privacy

The repo and site are public, so the player's name, age, school and results must never go in them. That includes commit messages, tests, issues and these documents.

- **The title comes from the player.** The app asks for the captain's name on first launch and shows it in the title, such as "Alex's Odyssey". The repo, web address and home-screen label just say **Odyssey**.
- The captain's name stays on the device. It isn't synced or put in backup files, so each device asks once.
- The player's online login uses a parent's email address.

## 11. Open questions

1. Which device does the player really use most? Look again after the trial.
2. Are 14 laurels and six blows right? Check after the trial.
3. Which choices should the player make? The ship's name, patron gods and which myths get cards first are all easy to hand over.
