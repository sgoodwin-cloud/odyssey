# Odyssey: starter questions

80 multiple-choice questions, ready to convert into JSON question packs: 50 on Greek mythology and 30 on space.

**The facts haven't been checked against sources yet.** Do that before they go live.

## How to read and convert this file

- Each question is one block, starting with its ID as a level 3 heading.
- `Subject`, `Level` and `Topic` are on the line below.
- The bold line is the question. The four options follow, and `[x]` marks the right answer.
- `Explanation` is shown after every answer, right or wrong.
- Make one pack per subject and level, such as `packs/gods-level-1.json`, using the same JSON fields as Up the Leagues. Set `checkBy` to null, as none of these should go out of date.
- In `packs/index.json`, the group is `space` for space questions and `myth` for the rest.
- The app shuffles the options, so their order here doesn't matter.
- Once the packs pass the checker, delete this file so that there's only one copy.

## How many there are

| Subject | Level 1 | Level 2 | Level 3 | Total |
|---|---|---|---|---|
| Gods and goddesses (`gods`) | 8 | 4 | 7 | 19 |
| Monsters and creatures (`monsters`) | 4 | 3 | 2 | 9 |
| Heroes and quests (`heroes`) | 3 | 2 | 4 | 9 |
| Myths and tales (`tales`) | 2 | 8 | 3 | 13 |
| Space and the solar system (`space`) | 10 | 10 | 10 | 30 |
| **Total** | **27** | **27** | **26** | **80** |

**Levels are a first estimate.** Move a question if real play shows it's in the wrong place, but do it before release, because its ID includes the level.

## Gods and goddesses

### gods-l1-001

Subject: `gods` | Level: 1 | Topic: `zeus`

**Who is the king of the Greek gods?**

- [ ] Hermes
- [ ] Apollo
- [x] Zeus
- [ ] Ares

Explanation: Zeus ruled the gods and controlled the sky. His weapon was the thunderbolt.

### gods-l1-002

Subject: `gods` | Level: 1 | Topic: `poseidon`

**Which god rules the sea and carries a trident?**

- [ ] Hades
- [ ] Apollo
- [ ] Dionysus
- [x] Poseidon

Explanation: Poseidon was Zeus's brother. A trident is a spear with three points.

### gods-l1-003

Subject: `gods` | Level: 1 | Topic: `olympus`

**What is the name of the mountain where the gods lived?**

- [ ] Mount Everest
- [x] Mount Olympus
- [ ] Mount Kilimanjaro
- [ ] Mount Etna

Explanation: Mount Olympus is a real mountain, and the highest in Greece.

### gods-l1-004

Subject: `gods` | Level: 1 | Topic: `athena`

**Which goddess of wisdom has an owl as her symbol?**

- [ ] Artemis
- [x] Athena
- [ ] Hera
- [ ] Aphrodite

Explanation: Athena was the goddess of wisdom. The city of Athens is named after her.

### gods-l1-005

Subject: `gods` | Level: 1 | Topic: `hermes`

**Which messenger of the gods wore winged sandals?**

- [ ] Apollo
- [ ] Hephaestus
- [x] Hermes
- [ ] Ares

Explanation: Hermes used his winged sandals to fly quickly with messages.

### gods-l1-006

Subject: `gods` | Level: 1 | Topic: `hades`

**Who is the god of the Underworld?**

- [ ] Ares
- [ ] Poseidon
- [ ] Apollo
- [x] Hades

Explanation: Hades ruled the land of the dead. His three-headed dog, Cerberus, guarded the entrance.

### gods-l1-007

Subject: `gods` | Level: 1 | Topic: `nike`

**Which goddess of victory shares her name with a sports brand?**

- [ ] Nemesis
- [ ] Puma
- [ ] Tyche
- [x] Nike

Explanation: Nike was often shown with wings.

### gods-l1-008

Subject: `gods` | Level: 1 | Topic: `ares`

**Who was the Greek god of war?**

- [x] Ares
- [ ] Apollo
- [ ] Hermes
- [ ] Hephaestus

Explanation: The Romans called him Mars, which is where the planet gets its name.

### gods-l2-001

Subject: `gods` | Level: 2 | Topic: `artemis`

**Who is the goddess of hunting and the Moon?**

- [ ] Aphrodite
- [x] Artemis
- [ ] Demeter
- [ ] Hestia

Explanation: Artemis was Apollo's twin sister and was famous for her skill with a bow.

### gods-l2-002

Subject: `gods` | Level: 2 | Topic: `titans`

**Who was the father of Zeus?**

- [ ] Uranus
- [x] Cronus
- [ ] Hyperion
- [ ] Helios

Explanation: Cronus was a Titan who swallowed his children, but Zeus escaped.

### gods-l2-003

Subject: `gods` | Level: 2 | Topic: `eros`

**Which god of love fired arrows to make people fall for each other?**

- [x] Eros
- [ ] Ares
- [ ] Helios
- [ ] Hypnos

Explanation: The Romans called him Cupid.

### gods-l2-004

Subject: `gods` | Level: 2 | Topic: `demeter`

**Who was the goddess of the harvest?**

- [ ] Athena
- [ ] Aphrodite
- [x] Demeter
- [ ] Hestia

Explanation: Demeter made the crops grow. She was also Persephone's mother.

### gods-l3-001

Subject: `gods` | Level: 3 | Topic: `hephaestus`

**Who was the blacksmith god who made things for the other gods?**

- [ ] Ares
- [ ] Pan
- [ ] Dionysus
- [x] Hephaestus

Explanation: Hephaestus was the god of fire and metalwork.

### gods-l3-002

Subject: `gods` | Level: 3 | Topic: `athena`

**What was special about the way Athena was born?**

- [ ] She grew out of an olive tree trunk
- [x] She sprang from Zeus's head
- [ ] She rose out of the sea foam
- [ ] She hatched from a golden egg

Explanation: The story says she came out fully grown and wearing armour.

### gods-l3-003

Subject: `gods` | Level: 3 | Topic: `hera`

**Which bird is the symbol of Hera, queen of the gods?**

- [x] Peacock
- [ ] Dove
- [ ] Eagle
- [ ] Nightingale

Explanation: The 'eyes' on a peacock's tail were said to come from Argus, Hera's many-eyed watchman.

### gods-l3-004

Subject: `gods` | Level: 3 | Topic: `dionysus`

**Who was the god of wine and parties?**

- [ ] Apollo
- [ ] Morpheus
- [x] Dionysus
- [ ] Pan

Explanation: Dionysus was also linked to the theatre.

### gods-l3-005

Subject: `gods` | Level: 3 | Topic: `iris`

**Who was the goddess of the rainbow?**

- [x] Iris
- [ ] Selene
- [ ] Eos
- [ ] Hebe

Explanation: Iris carried messages for the gods. Part of your eye is named after her.

### gods-l3-006

Subject: `gods` | Level: 3 | Topic: `muses`

**How many Muses, the goddesses of the arts, were there?**

- [x] Nine
- [ ] Seven
- [ ] Twelve
- [ ] Three

Explanation: Each Muse came to have her own subject, such as history, dance or comedy. The word 'music' comes from them.

### gods-l3-007

Subject: `gods` | Level: 3 | Topic: `food-of-the-gods`

**What was the food of the gods called?**

- [x] Ambrosia
- [ ] Halloumi
- [ ] Manna
- [ ] Moussaka

Explanation: The gods ate ambrosia and drank nectar, which helped keep them immortal.

## Monsters and creatures

### monsters-l1-001

Subject: `monsters` | Level: 1 | Topic: `medusa`

**Medusa had what on her head instead of hair?**

- [ ] Feathers
- [ ] Flames
- [x] Snakes
- [ ] Worms

Explanation: Anyone who looked Medusa in the eye was turned to stone.

### monsters-l1-002

Subject: `monsters` | Level: 1 | Topic: `minotaur`

**The Minotaur was half man and half what?**

- [ ] Horse
- [x] Bull
- [ ] Goat
- [ ] Lion

Explanation: The Minotaur lived in a maze called the Labyrinth, where the hero Theseus defeated it.

### monsters-l1-003

Subject: `monsters` | Level: 1 | Topic: `pegasus`

**What was the name of the famous winged horse?**

- [ ] Chiron
- [ ] Arion
- [ ] Bucephalus
- [x] Pegasus

Explanation: Pegasus sprang from Medusa when Perseus cut off her head.

### monsters-l1-004

Subject: `monsters` | Level: 1 | Topic: `centaurs`

**A centaur is half human and half what?**

- [ ] Serpent
- [ ] Eagle
- [x] Horse
- [ ] Goat

Explanation: The wisest centaur was Chiron, who taught heroes such as Achilles.

### monsters-l2-001

Subject: `monsters` | Level: 2 | Topic: `hydra`

**What happened when you cut off one of the Hydra's heads?**

- [ ] It shrank to half its size
- [x] Two more grew back
- [ ] It started breathing fire
- [ ] It turned to stone

Explanation: Heracles beat it with help from his nephew, who sealed the necks with fire.

### monsters-l2-002

Subject: `monsters` | Level: 2 | Topic: `sphinx`

**The Sphinx, who asked tricky riddles, had the body of which animal?**

- [ ] Bull
- [x] Lion
- [ ] Horse
- [ ] Serpent

Explanation: The Greek Sphinx had a woman's head, a lion's body and a bird's wings.

### monsters-l2-003

Subject: `monsters` | Level: 2 | Topic: `sirens`

**How did the Sirens lure sailors towards the rocks?**

- [ ] By dancing
- [ ] By offering treasure
- [x] By singing
- [ ] By waving lamps

Explanation: Odysseus had his crew plug their ears with wax.

### monsters-l3-001

Subject: `monsters` | Level: 3 | Topic: `cyclops`

**What was the name of the one-eyed giant that Odysseus tricked?**

- [ ] Antaeus
- [ ] Talos
- [ ] Typhon
- [x] Polyphemus

Explanation: Polyphemus was a Cyclops. Odysseus told him his name was 'Nobody'.

### monsters-l3-002

Subject: `monsters` | Level: 3 | Topic: `chimera`

**The Chimera breathed fire and was part lion, part snake and part what?**

- [x] Goat
- [ ] Bear
- [ ] Wolf
- [ ] Crocodile

Explanation: The hero Bellerophon defeated the Chimera while riding the winged horse Pegasus.

## Heroes and quests

### heroes-l1-001

Subject: `heroes` | Level: 1 | Topic: `heracles`

**Which hero had to complete twelve difficult tasks called labours?**

- [ ] Perseus
- [ ] Odysseus
- [ ] Achilles
- [x] Heracles

Explanation: Heracles is better known by his Roman name, Hercules.

### heroes-l1-002

Subject: `heroes` | Level: 1 | Topic: `trojan-war`

**The Greeks hid inside a giant wooden horse to get into which city?**

- [ ] Corinth
- [ ] Sparta
- [ ] Thebes
- [x] Troy

Explanation: The Trojans pulled the horse inside their walls, and the soldiers crept out at night.

### heroes-l1-003

Subject: `heroes` | Level: 1 | Topic: `achilles`

**Which part of Achilles' body was his weak spot?**

- [x] His heel
- [ ] His neck
- [ ] His knee
- [ ] His elbow

Explanation: His mother held him by the heel when she dipped him in a magical river.

### heroes-l2-001

Subject: `heroes` | Level: 2 | Topic: `perseus`

**Which hero cut off Medusa's head?**

- [ ] Bellerophon
- [ ] Jason
- [x] Perseus
- [ ] Theseus

Explanation: Perseus looked at her reflection in his shield so he wasn't turned to stone.

### heroes-l2-002

Subject: `heroes` | Level: 2 | Topic: `jason`

**What was the name of the ship Jason sailed to find the Golden Fleece?**

- [ ] Odyssey
- [ ] Atlas
- [ ] Apollo
- [x] Argo

Explanation: Jason's crew were called the Argonauts after the ship.

### heroes-l3-001

Subject: `heroes` | Level: 3 | Topic: `theseus`

**Who gave Theseus a ball of thread so he could find his way out of the Labyrinth?**

- [x] Ariadne
- [ ] Andromeda
- [ ] Medea
- [ ] Penelope

Explanation: Ariadne was the daughter of King Minos of Crete.

### heroes-l3-002

Subject: `heroes` | Level: 3 | Topic: `odysseus`

**Which enchantress turned Odysseus's men into pigs?**

- [x] Circe
- [ ] Medea
- [ ] Cassandra
- [ ] Calypso

Explanation: Odysseus resisted her magic with a special herb given to him by Hermes.

### heroes-l3-003

Subject: `heroes` | Level: 3 | Topic: `odysseus`

**What was the name of the island home Odysseus was trying to get back to?**

- [x] Ithaca
- [ ] Rhodes
- [ ] Naxos
- [ ] Crete

Explanation: His journey home from Troy took ten years.

### heroes-l3-004

Subject: `heroes` | Level: 3 | Topic: `trojan-war`

**Which Trojan prince took Helen to Troy, starting the Trojan War?**

- [ ] Menelaus
- [x] Paris
- [ ] Ajax
- [ ] Hector

Explanation: Helen was married to Menelaus, King of Sparta, so the Greeks sailed to Troy to get her back.

## Myths and tales

### tales-l1-001

Subject: `tales` | Level: 1 | Topic: `pandora`

**Who opened a box (or jar) and let troubles out into the world?**

- [ ] Helen
- [ ] Ariadne
- [x] Pandora
- [ ] Persephone

Explanation: Pandora's curiosity got the better of her. The one thing left inside was hope.

### tales-l1-002

Subject: `tales` | Level: 1 | Topic: `midas`

**King Midas was granted a wish. What happened to things he touched?**

- [ ] They vanished completely
- [ ] They turned to stone
- [x] They turned to gold
- [ ] They froze into ice

Explanation: Even his food turned to gold, so he soon wished he could undo it.

### tales-l2-001

Subject: `tales` | Level: 2 | Topic: `prometheus`

**Who stole fire from the gods and gave it to humans?**

- [ ] Epimetheus
- [ ] Atlas
- [ ] Cronus
- [x] Prometheus

Explanation: Zeus punished Prometheus by chaining him to a rock.

### tales-l2-002

Subject: `tales` | Level: 2 | Topic: `orpheus`

**Which musical instrument did Orpheus play?**

- [ ] Drum
- [x] Lyre
- [ ] Trumpet
- [ ] Flute

Explanation: A lyre is like a small harp. His music could charm animals.

### tales-l2-003

Subject: `tales` | Level: 2 | Topic: `atlas`

**Which Titan was punished by having to hold up the sky?**

- [ ] Oceanus
- [x] Atlas
- [ ] Cronus
- [ ] Prometheus

Explanation: Books of maps are called atlases, a name linked to him.

### tales-l2-004

Subject: `tales` | Level: 2 | Topic: `arachne`

**Athena turned a boastful weaver called Arachne into what?**

- [ ] A silkworm
- [ ] A moth
- [ ] A snake
- [x] A spider

Explanation: This is why the scientific word for spiders and their relatives is 'arachnids'.

### tales-l2-005

Subject: `tales` | Level: 2 | Topic: `narcissus`

**What did Narcissus fall in love with?**

- [x] His own reflection
- [ ] A marble statue
- [ ] A river nymph
- [ ] A painting of a queen

Explanation: He couldn't stop gazing into a pool. The narcissus flower is named after him.

### tales-l2-006

Subject: `tales` | Level: 2 | Topic: `underworld`

**What was the name of the famous river in the Underworld?**

- [ ] Nile
- [ ] Tiber
- [x] Styx
- [ ] Danube

Explanation: A ferryman called Charon carried souls across the water.

### tales-l2-007

Subject: `tales` | Level: 2 | Topic: `sisyphus`

**What was Sisyphus forced to do forever in the Underworld?**

- [ ] Build a wall around a city
- [ ] Row a boat across a dark lake
- [x] Push a boulder up a hill
- [ ] Count every grain of sand

Explanation: Every time he got near the top, the boulder rolled back down and he had to start again.

### tales-l2-008

Subject: `tales` | Level: 2 | Topic: `echo`

**What was the nymph Echo cursed to do?**

- [x] Repeat other people's words
- [ ] Sleep for a hundred years
- [ ] Dance until the Sun went down
- [ ] Tell the truth to every stranger

Explanation: Hera cursed her so she could only repeat the last words she heard. That's where we get the word 'echo'.

### tales-l3-001

Subject: `tales` | Level: 3 | Topic: `persephone`

**Persephone had to spend part of each year in the Underworld after eating the seeds of which fruit?**

- [ ] Fig
- [ ] Passion fruit
- [x] Pomegranate
- [ ] Apple

Explanation: The Greeks used this story to explain winter: her mother Demeter was sad while she was away.

### tales-l3-002

Subject: `tales` | Level: 3 | Topic: `icarus`

**Icarus flew too close to the Sun. Who made his wings?**

- [x] Daedalus
- [ ] Minos
- [ ] Orpheus
- [ ] Hippocrates

Explanation: Daedalus was his father, a brilliant inventor. The wax holding the wings together melted.

### tales-l3-003

Subject: `tales` | Level: 3 | Topic: `daphne`

**The nymph Daphne was turned into what to escape from Apollo?**

- [ ] A bright star
- [ ] A white swan
- [ ] A mountain spring
- [x] A laurel tree

Explanation: Apollo wore laurel leaves afterwards to remember her. Laurel wreaths became a prize for winners.

## Space and the solar system

### space-l1-001

Subject: `space` | Level: 1 | Topic: `sun`

**What is at the centre of our solar system?**

- [ ] Jupiter
- [ ] The Earth
- [ ] The Moon
- [x] The Sun

Explanation: The Sun is a star, and all the planets travel around it.

### space-l1-002

Subject: `space` | Level: 1 | Topic: `planets`

**How many planets are there in our solar system?**

- [ ] Six
- [ ] Seven
- [ ] Twelve
- [x] Eight

Explanation: Pluto used to be counted as the ninth, but since 2006 it has been called a dwarf planet.

### space-l1-003

Subject: `space` | Level: 1 | Topic: `mars`

**Which planet is known as the Red Planet?**

- [ ] Saturn
- [x] Mars
- [ ] Mercury
- [ ] Venus

Explanation: Mars looks red because its dusty soil contains rusty iron.

### space-l1-004

Subject: `space` | Level: 1 | Topic: `jupiter`

**Which is the biggest planet in our solar system?**

- [ ] Saturn
- [ ] Earth
- [ ] Neptune
- [x] Jupiter

Explanation: Jupiter is so big that more than 1,000 Earths could fit inside it. It's named after the Roman version of Zeus.

### space-l1-005

Subject: `space` | Level: 1 | Topic: `mercury`

**Which planet is closest to the Sun?**

- [ ] Venus
- [ ] Mars
- [ ] Neptune
- [x] Mercury

Explanation: Mercury is also the smallest planet. It's named after the Roman version of Hermes, because it moves so quickly.

### space-l1-006

Subject: `space` | Level: 1 | Topic: `saturn`

**Which planet is famous for its big, bright rings?**

- [ ] Venus
- [ ] Mercury
- [ ] Mars
- [x] Saturn

Explanation: Saturn's rings are made of pieces of ice and rock. Some are as small as dust and others are as big as houses.

### space-l1-007

Subject: `space` | Level: 1 | Topic: `moon`

**What travels around the Earth about once a month?**

- [ ] Mars
- [ ] The Sun
- [ ] The North Star
- [x] The Moon

Explanation: The Moon takes about 27 days to go once around the Earth.

### space-l1-008

Subject: `space` | Level: 1 | Topic: `earth`

**About how long does the Earth take to go around the Sun?**

- [x] One year
- [ ] One month
- [ ] One week
- [ ] One day

Explanation: It takes about 365 and a quarter days. The extra quarters add up, which is why we have leap years.

### space-l1-009

Subject: `space` | Level: 1 | Topic: `earth`

**What causes day and night on Earth?**

- [x] The Earth spinning
- [ ] Clouds covering the sky
- [ ] The Sun going out at night
- [ ] The Moon blocking the Sun

Explanation: The Earth spins around once a day. It's daytime on the side facing the Sun and night on the other side.

### space-l1-010

Subject: `space` | Level: 1 | Topic: `exploration`

**Who was the first person to walk on the Moon?**

- [ ] Buzz Aldrin
- [ ] Yuri Gagarin
- [x] Neil Armstrong
- [ ] Tim Peake

Explanation: Neil Armstrong stepped onto the Moon in July 1969. Buzz Aldrin joined him about 20 minutes later.

### space-l2-001

Subject: `space` | Level: 2 | Topic: `venus`

**Which is the hottest planet in our solar system?**

- [x] Venus
- [ ] Mars
- [ ] Mercury
- [ ] Jupiter

Explanation: Mercury is closer to the Sun, but Venus has thick clouds and air that trap the heat. It's about 465°C there.

### space-l2-002

Subject: `space` | Level: 2 | Topic: `neptune`

**Which planet is furthest from the Sun?**

- [ ] Saturn
- [x] Neptune
- [ ] Uranus
- [ ] Mercury

Explanation: Neptune takes about 165 years to go around the Sun once. It's named after the Roman version of Poseidon.

### space-l2-003

Subject: `space` | Level: 2 | Topic: `asteroids`

**The main asteroid belt lies between Mars and which other planet?**

- [ ] Uranus
- [ ] Neptune
- [x] Jupiter
- [ ] Earth

Explanation: Asteroids are lumps of rock and metal left over from when the planets formed.

### space-l2-004

Subject: `space` | Level: 2 | Topic: `jupiter`

**What is Jupiter's Great Red Spot?**

- [ ] A deep crater
- [x] A giant storm
- [ ] A huge volcano
- [ ] A dusty red desert

Explanation: The storm is wider than the whole Earth, and it has been blowing for well over a hundred years.

### space-l2-005

Subject: `space` | Level: 2 | Topic: `gravity`

**Which force keeps the planets going around the Sun?**

- [ ] Electricity
- [ ] Friction
- [ ] Air resistance
- [x] Gravity

Explanation: The Sun's gravity pulls on the planets, which stops them flying off into space.

### space-l2-006

Subject: `space` | Level: 2 | Topic: `uranus`

**Which planet is tipped over so far that it spins on its side?**

- [ ] Jupiter
- [x] Uranus
- [ ] Neptune
- [ ] Mars

Explanation: Scientists think something huge may have crashed into Uranus long ago and knocked it over.

### space-l2-007

Subject: `space` | Level: 2 | Topic: `comets`

**What are comets mostly made of?**

- [ ] Fire and smoke
- [x] Ice and dust
- [ ] Hot melted lava
- [ ] Gold and silver

Explanation: When a comet gets close to the Sun, some of its ice turns to gas and makes a long glowing tail.

### space-l2-008

Subject: `space` | Level: 2 | Topic: `mars`

**Olympus Mons is the tallest volcano on any planet we know of. Which planet is it on?**

- [ ] Venus
- [x] Mars
- [ ] Mercury
- [ ] Earth

Explanation: It's named after Mount Olympus, the home of the Greek gods, and it's more than twice as tall as Mount Everest.

### space-l2-009

Subject: `space` | Level: 2 | Topic: `milky-way`

**What is the name of the galaxy we live in?**

- [ ] The Big Dipper
- [ ] Orion's Belt
- [x] The Milky Way
- [ ] Andromeda

Explanation: In a Greek myth, the Milky Way was made from milk spilled by the goddess Hera.

### space-l2-010

Subject: `space` | Level: 2 | Topic: `constellations`

**What do we call a group of stars that makes a pattern in the sky?**

- [ ] A solar system
- [ ] A satellite
- [x] A constellation
- [ ] A meteor shower

Explanation: Many constellations are named after Greek myths, including Orion, Perseus and Pegasus.

### space-l3-001

Subject: `space` | Level: 3 | Topic: `light`

**About how long does light from the Sun take to reach the Earth?**

- [x] 8 minutes
- [ ] 8 seconds
- [ ] 8 days
- [ ] 8 hours

Explanation: The Sun is about 150 million kilometres away, so even light needs just over 8 minutes to get here.

### space-l3-002

Subject: `space` | Level: 3 | Topic: `moons`

**Titan is the largest moon of which planet?**

- [ ] Jupiter
- [x] Saturn
- [ ] Neptune
- [ ] Mars

Explanation: Titan is even bigger than the planet Mercury. It's named after the Titans, the gods who ruled before Zeus.

### space-l3-003

Subject: `space` | Level: 3 | Topic: `eclipses`

**What happens during a solar eclipse?**

- [ ] The Earth blocks the Moon's light
- [x] The Moon blocks the Sun's light
- [ ] Thick clouds hide the Sun
- [ ] The Sun cools down for a few minutes

Explanation: The Moon passes between the Earth and the Sun, and its shadow falls on part of the Earth.

### space-l3-004

Subject: `space` | Level: 3 | Topic: `sun`

**Which gas is the Sun mostly made of?**

- [ ] Carbon dioxide
- [ ] Nitrogen
- [ ] Oxygen
- [x] Hydrogen

Explanation: Deep inside the Sun, hydrogen is turned into another gas called helium. That gives out heat and light.

### space-l3-005

Subject: `space` | Level: 3 | Topic: `venus`

**Which planet has a day that is longer than its year?**

- [ ] Neptune
- [ ] Mars
- [x] Venus
- [ ] Saturn

Explanation: Venus takes about 243 Earth days to spin round once, but only 225 to go around the Sun.

### space-l3-006

Subject: `space` | Level: 3 | Topic: `jupiter`

**Which planet spins the fastest, with a day of only about 10 hours?**

- [x] Jupiter
- [ ] Mercury
- [ ] Earth
- [ ] Mars

Explanation: Jupiter is the biggest planet but has the shortest day. It spins so fast that it bulges in the middle.

### space-l3-007

Subject: `space` | Level: 3 | Topic: `saturn`

**Which planet is so light for its size that it would float in a giant bath of water?**

- [ ] Earth
- [ ] Mercury
- [x] Saturn
- [ ] Venus

Explanation: Saturn is made mostly of very light gases. You'd need an enormous bath to test it!

### space-l3-008

Subject: `space` | Level: 3 | Topic: `moons`

**What is the biggest moon in the solar system?**

- [ ] Europa
- [ ] Titan
- [ ] The Earth's Moon
- [x] Ganymede

Explanation: Ganymede goes around Jupiter, and Titan is a close second. In the myths, Ganymede was cupbearer to Zeus.

### space-l3-009

Subject: `space` | Level: 3 | Topic: `moons`

**Mars has two small moons. What are they called?**

- [ ] Romulus and Remus
- [x] Phobos and Deimos
- [ ] Apollo and Artemis
- [ ] Castor and Pollux

Explanation: They're named after the sons of Ares, the Greek god of war. Their names mean 'fear' and 'terror'.

### space-l3-010

Subject: `space` | Level: 3 | Topic: `uranus`

**Which planet is named after a Greek god instead of a Roman one?**

- [ ] Neptune
- [x] Uranus
- [ ] Jupiter
- [ ] Mercury

Explanation: Uranus was the Greek god of the sky and the grandfather of Zeus.
