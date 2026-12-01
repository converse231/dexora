/* EVENT LOOKS: Pokemon dressed for a dated event, drawn for this game.

   HAND-WRITTEN, not fetched: no API has these, because nobody else drew them.
   The art is `art/events/<event>/<base id>.jpg`, made into the front sprite
   `public/sprites/event/<event>/<base id>.png` by `npm run eventart`. There is
   no back sprite, no shiny, no Origin and no strip - which is what keeps them
   out of battles and off the tiers that need their own drawing.

   A LOOK IS A SPECIES, like a form: it has a Dex entry, a Box row and a tier
   row, and it is appended to `SPECIES` (dex.js) by its `wave`, after every
   form - one past the forms' last wave, and fetch-forms counts these when it
   picks the next one, so a form fetched later still APPENDS. Saves are keyed
   by position; an event look's position never moves.

   IT IS COUNTED BY NOTHING: the Dex files it under Event, not a region, and
   no medal, rank, bonus or "left to find" counts it (`isEvent`, `DEX_TOTAL`),
   so a player who missed the event can still finish the dex. (`genOf` reads
   through to its species, as a Mega's does, for what only a roll reads.) It is
   met only while its event runs (`eventLive`), as a rare substitution for its
   own species - wherever that species is met, and nowhere it is not
   (`eventLook` in events.js). It evolves the way its species does, look to
   look, at the species' own price.

   Ids are 19901 and up: under the 30000 the trading server accepts
   (`between 1 and 30000` in trading.sql; 20000 until the Grateful Harvest
   took the first ids past it, 2026-11-19), and above the plates and looks
   (PLATE_BASE + a PokeAPI form id, 19716 at most today). fetch-forms refuses
   a form of its own that lands on one. An id is a saved fact: never renumber
   one. */

export const EVENT_WAVE = 6;

/* AN EVENT IS ONE WEEK (2026-10-26, your call: "with the amount of Pokemon we
   have it is easy to complete within days"): seven local days, start to end
   inclusive, and a longer celebration is a run of weeks, each its own event
   - its own costumes, its own hunted legendary, its own title (check.mjs
   holds every event to seven days and none to overlap). Events of one
   celebration share a `shelf`: the items sold on their days (items.js
   `event`), so a Hallow Ball bought in week one still works in week two. */
export const EVENTS = [
  {
    id: "halloween",
    name: "Hallowed Night",
    // The title every look in the Pokedex earns (titles.js).
    title: "Hallowed Hunter",
    // Its mark on the chip, the board and the poster; its look is `.ev-<id>` (styles.css).
    emblem: "🎃",
    shelf: "halloween",
    /* ITS SKY: the Pokemon that float across its poster (Season.jsx), the
       Arena's own PMD walks baked by `npm run drift` - up to five, each on its
       own lane (asked for, 2026-10-29). FLIERS AND FLOATERS ONLY: a walker
       (Sableye, Gengar, Mimikyu, Pikachu) striding through the air read
       wrong. */
    drift: [92, 93, 42, 425, 41],
    /* A check-in on this weekday (0 Sunday .. 6 Saturday) while the event
       runs pays these on top of the day's own reward (asked for, 2026-10-20:
       Friday's check-in, Hallow Balls). Five are a check-in day's worth. */
    checkin: { weekday: 5, items: { "hallow-ball": 5 } },
    // Local days, inclusive, as dayKey() writes them (daily.js).
    start: "20261024",
    end: "20261030",   // a fortnight until 2026-10-26: the second week is The Haunting
    looks: [
      { id: 19901, of: 92, title: "Witch Hat Gastly", flavor: "It found a witch's hat in the Pokémon Tower and will not give it back. The gas curls round the brim to keep it on." },
      { id: 19902, of: 93, title: "Witch Hat Haunter", flavor: "It pulls the hat down over its eyes and sneaks up on anyone out after dark. The spikes poke out under the brim." },
      { id: 19903, of: 94, title: "Witch Hat Gengar", flavor: "On the longest night it tips its hat to its own shadow. Its grin is the last thing you see before the lights go out." },
      { id: 19904, of: 778, title: "Pumpkin Mimikyu", flavor: "This year's disguise is a stitched jack-o'-lantern. It drew the face itself, and it is very proud of it." },
      { id: 19905, of: 41, title: "Vampire Zubat", flavor: "A fledgling that has only just found its fangs. It practises its bite on berries and gets the juice everywhere." },
      { id: 19906, of: 42, title: "Vampire Golbat", flavor: "It sweeps its cape over its face and opens a mouth full of dripping fangs. It is only ever hungry." },
      { id: 19907, of: 169, title: "Vampire Crobat", flavor: "The Count of the caves. It wears a gold medallion and a high collar, and four wings carry it without a sound." },
      /* THE SECOND WAVE (2026-10-24, asked for: the first seven were three
         families and an afternoon's work). One a map, each a costume of its
         own: no next stage is drawn, so evolving one leaves the costume behind
         (fetch-evolutions writes no row) and every look is a catch. Ids run on
         past the hunt's - a position follows its id (dex.js), so the hunt
         never moves. */
      { id: 19909, of: 163, title: "Sheet Ghost Hoothoot", flavor: "It found a bedsheet on a washing line and cut two holes for its eyes. It hoots \"boo\" at anyone who walks under its tree." },
      { id: 19910, of: 228, title: "Skeleton Houndour", flavor: "Its bones are only painted on, but it rattles them anyway. The pack follows the one in the skull hood." },
      { id: 19911, of: 261, title: "Werewolf Poochyena", flavor: "Under the full moon it pulls on a wolf's head and howls far bigger than it is. The claws are cardboard." },
      { id: 19912, of: 361, title: "Mummy Snorunt", flavor: "It wrapped itself up against the cold and kept going. One loose bandage always trails behind it in the snow." },
      { id: 19913, of: 622, title: "Frankenstein Golett", flavor: "Somebody bolted its neck and stitched its brow, and it has never once stopped to ask why. The jacket was always too small." },
      { id: 19914, of: 425, title: "Trick-or-Treat Drifloon", flavor: "It drifts from door to door in cat ears with its bucket held out. Nobody has ever dared to give it a trick." },
      { id: 19915, of: 592, title: "Ghost Bride Frillish", flavor: "It drifts up the shore in a veil of old lace, holding roses that wilted long ago. It is still waiting at the water's edge." },
    ],
    /* THE NIGHTMARE: the event's legendary, never a swap and never in the
       grass. The first time, one of EVERY look of the event in the Pokedex
       calls it (2026-10-31, asked for: "one of each, not just 20"); after
       that each costume caught on the event's days is a Bad Dream, and at
       `again` the next wild meeting in `area` IS it. Lost - fled or run from - it waxes back to `keep`, and three
       more costumes bring it round again. Caught, it is the `medal` and its
       `name`, a title of its own beside the event's. */
    hunt: { id: 19908, of: 491, title: "Scarecrow Darkrai", flavor: "It stitched a sack over its head and stuffed its sleeves with straw to stand in the fields - and every crow that lands on it dreams of the dark.", medal: "nightmare", name: "Nightmare King", again: 25, area: "tower" },   // 7 and 4 at 1 costume in 16 meetings; now 1 in 2 (2026-10-24)
  },
  /* HALLOWED NIGHT'S SECOND WEEK (2026-10-26, asked for): costumes
     and a new legendary, from Halloween itself - whole lines this time, second
     and final stages too. Each stage is a catch of its own AND a drawn line
     evolves in costume (2026-10-31, asked for: it shipped with none evolving,
     `evolves: false`); a look whose next stage nobody drew is a dead end, as
     the first week's. A later stage is rarely met wild (Dusknoir
     almost never), so a look may also be met `on` its line's base: meeting a
     Duskull can be any of the three Reapers (events.js `eventLook`). Themes
     the first week did not wear, and no devils (your call). */
  {
    id: "haunting",
    name: "The Haunting",
    title: "Phantom Hunter",
    emblem: "👻",
    shelf: "halloween",
    drift: [93, 355, 477, 198, 278],
    // HARDER (2026-10-26, asked for): a third of the species' meetings, where the first week had half.
    share: 1 / 3,
    checkin: { weekday: 5, items: { "hallow-ball": 5 } },
    start: "20261031",
    end: "20261106",
    looks: [
      { id: 19916, of: 355, title: "Grim Reaper Duskull", flavor: "It drags a scythe twice its size and never quite lifts it. It counts the hours to midnight on its one red eye." },
      { id: 19917, of: 356, on: 355, title: "Grim Reaper Dusclops", flavor: "Its hooded robe hides the hollow body, and the scythe rests on its shoulder. Whatever it swallows, it keeps an hourglass for." },
      { id: 19918, of: 477, on: 355, title: "Grim Reaper Dusknoir", flavor: "The reaper of the Pokémon Tower. It reads names off a long scroll by candlelight, and its scythe never makes a sound." },
      { id: 19919, of: 52, title: "Black Cat Meowth", flavor: "It painted its fur black and its charm moon silver, and it crosses every path it can find. Nobody's luck has changed." },
      { id: 19920, of: 278, title: "Ghost Pirate Wingull", flavor: "It flies a tattered flag from a ship that sank a hundred years ago. The eyepatch is on the wrong eye." },
      { id: 19921, of: 279, on: 278, title: "Ghost Captain Pelipper", flavor: "Captain of a ship nobody has seen in a century. It still carries the crew's last letters in its bill." },
      { id: 19922, of: 54, title: "Zombie Psyduck", flavor: "Its headache finally won. It shuffles about with its arms out, moaning - which is what it always did." },
      { id: 19923, of: 74, title: "Gargoyle Geodude", flavor: "It perches on the mansion's roof with stone wings and stone horns, and holds its pose until dawn." },
      { id: 19924, of: 75, on: 74, title: "Gargoyle Graveler", flavor: "Four stone arms and a pair of stone wings. It guards the mansion's gate and pretends to be a statue whenever anyone looks." },
      { id: 19925, of: 76, on: 74, title: "Gargoyle Golem", flavor: "The great gargoyle of the bell tower. When the midnight bell rings, it stretches its wings for the first time all year." },
      { id: 19926, of: 50, title: "Gravedigger Diglett", flavor: "It pops up in the old graveyard beside a crooked headstone, lantern in hand, and pops back down before you can read the name." },
      { id: 19927, of: 51, on: 50, title: "Gravedigger Dugtrio", flavor: "Three gravediggers, three top hats, one very old headstone. They never agree on whose turn it is to dig." },
      /* Two that never evolve (2026-10-26, asked for): full-grown, and met at
         3-5% where they live. */
      { id: 19928, of: 324, title: "Cauldron Torkoal", flavor: "Its shell became a witch's cauldron, and the smoke from its nostrils bubbles up green. Something in there smells like soup." },
      // RARE (asked for: "its sprite looks so special"): a fifth of the week's odds - about one Tower meeting in 200 by day.
      { id: 19929, of: 302, rare: 0.2, title: "Phantom Thief Sableye", flavor: "A domino mask, a swirling cape and a sack of stolen gems. It leaves a calling card in every tomb it robs." },
      // Drawn from an earlier prompt, and back in the week for it (2026-10-26).
      { id: 19930, of: 77, title: "Headless Horseman Ponyta", flavor: "It gallops through the fields in a rider's tattered cloak, a glowing jack-o'-lantern swinging from its saddle." },
      /* THE THIRD WAVE (2026-10-27, asked for: two more lines and three more
         one-of-a-kind catches). Ids run on past the Reaper's, so the hunt never
         moves; each needs its row in trading.sql's event_slots(). */
      { id: 19932, of: 198, rare: 3, title: "Plague Doctor Murkrow", flavor: "A beaked mask, a little leather hat and a cane it is far too proud of. It makes its rounds of the graveyard every night." },
      { id: 19933, of: 430, on: 198, rare: 3, title: "Plague Doctor Honchkrow", flavor: "The head doctor of the night. Its lantern is the last light in the street, and every Murkrow follows it on its rounds." },
      { id: 19934, of: 63, title: "Fortune Teller Abra", flavor: "It dozes under a little turban beside a crystal ball. It already knows your fortune - it just will not wake up to tell you." },
      { id: 19935, of: 64, on: 63, title: "Fortune Teller Kadabra", flavor: "It fans a hand of tarot cards and its spoon points at one. It always draws the same card for you, and it never says which." },
      { id: 19936, of: 65, on: 63, title: "Fortune Teller Alakazam", flavor: "The seer of the fair. Two spoons circle its crystal ball, and the mist inside it shows next year's Halloween." },
      // Evolved, so each is met on its line's first stage too: still one costume and one catch.
      /* EVERY ONE MET IS DRESSED (`rare` 3, the share times three; 2026-10-29, audited):
         Murkrow and Riolu are 0.1-0.6% of their best maps, so at a third the
         Plague Doctors and the Monster Hunter took 900-2,300 meetings each. */
      { id: 19937, of: 448, on: 447, rare: 3, title: "Monster Hunter Lucario", flavor: "It reads every costume's aura by lantern light. It has hunted down every monster in the mansion and found them all very friendly." },
      { id: 19938, of: 199, on: 79, title: "Ghost Story Slowking", flavor: "It holds a candle under its chin and opens the old book. Its stories are so slow that the scary part arrives after sunrise." },
      { id: 19939, of: 465, on: 114, title: "Swamp Monster Tangrowth", flavor: "It rose out of the bog wearing half of it. A frog has lived on its shoulder for three Halloweens and has never once been asked to leave." },
    ],
    hunt: { id: 19931, of: 487, title: "Grim Reaper Giratina", flavor: "It rose out of the Distortion World in a reaper's hood, its scythe as long as its wings - and the Pokémon Mansion's clocks all stopped at midnight.", medal: "reaper", name: "The Reaper", again: 25, area: "mansion" },
  },
  /* PONCHO PARADE (2026-10-28, asked for): Pikachu in the Pokemon Center's
     ponchos - the 16 printed on Japan's promo cards, three sold only as
     figures and keychains (Sableye, Altaria, Scizor), the Magikarp and
     Gyarados costumes of the same series, and one of our own (Mega Gengar,
     for the ghosts). Pinsir, Latias, Latios, Venusaur, Blastoise and
     Garchomp were drawn up and left out (2026-10-29, your call) - so the
     Mirage Desert, Ground alone, has no poncho.
     Every look is a Pikachu, so a poncho is never met in a Pikachu's place:
     the week ROAMS (`roam`, events.js `roamLook`) - a share of every walking
     meeting on a map is a poncho whose Pokemon (`wears`) shares a type with
     the map, so a Charizard poncho is met on the volcano and a Gyarados one
     by the water. A poncho printed on a real card (`card`, the promo set in
     data/cards/sets/poncho.js) files that card into your collection on its
     first catch (the engine's `grantPromo`); a card that shows three ponchos
     comes with each of them. Daylight: the ponchos are out by day. */
  {
    id: "ponchos",
    name: "Poncho Parade",
    title: "Poncho Collector",
    emblem: "⚡",
    shelf: "ponchos",
    // Mew, Rayquaza and Altaria among the bunting (a Pikachu walks; it does not fly).
    drift: [151, 384, 334],
    poster: "1240 / 832",
    evolves: false,
    roam: true,
    daytime: true,
    // Of EVERY walking meeting on a map with a poncho that fits it, not of one species'.
    share: 1 / 12,
    checkin: { weekday: 5, items: { "poncho-honey": 1 } },
    // Two days after The Haunting (asked for, 2026-10-29).
    start: "20261108",
    end: "20261114",
    lore: "Every autumn the Pokémon Center sews a new parade of ponchos - and this year the Pikachu got to the rack first. They are out all over the region with the hoods pulled up: wings flapping, tails trailing, sleeves two sizes too long. Each poncho draws its Pikachu where its Pokémon would live, so the Charizard ones are by the volcano and the Gyarados ones down by the water. Catch one that was ever printed on a card and the card is yours. And something pink has been seen in the Safari Zone, wearing a poncho of its own.",
    looks: [
      // On a real card: the Mega Charizard X and Y Special Boxes (2016).
      { id: 19940, of: 25, wears: 10034, card: "poncho-xy207", title: "Charizard X Poncho Pikachu", flavor: "Its poncho is Mega Charizard X: black, with blue flames stitched round the hood. It practises a roar in the mirror and squeaks every time." },
      { id: 19941, of: 25, wears: 10035, card: "poncho-xy208", title: "Charizard Y Poncho Pikachu", flavor: "It wears Mega Charizard Y's great orange wings on its back and flaps them hard on every hilltop. It has not taken off yet." },
      // The Skytree Town Special Box (2016): Rayquaza, and its shiny in black.
      { id: 19942, of: 25, wears: 384, card: "poncho-xy230", title: "Rayquaza Poncho Pikachu", flavor: "A long green Rayquaza poncho with a tail that trails behind it for metres. It coils up in the tail to sleep." },
      // RARE: the black one, as rare in its box as a shiny is in the grass.
      { id: 19943, of: 25, wears: 384, card: "poncho-xy231", rare: 0.25, title: "Shiny Rayquaza Poncho Pikachu", flavor: "The black Rayquaza poncho, gold rings down its length. Only a few were ever sewn, and this Pikachu will not let anyone else try it on." },
      { id: 19944, of: 25, wears: 10079, card: "poncho-xy274", title: "Mega Rayquaza Poncho Pikachu", flavor: "Mega Rayquaza's golden whiskers stream from the hood when it runs. It runs everywhere, just to see them stream." },
      // The Pikachu Mega Campaign (2015): three in one card.
      { id: 19945, of: 25, wears: 10069, card: "poncho-xy203", title: "Audino Poncho Pikachu", flavor: "A soft white Mega Audino poncho with long frilled ears. It pats anyone who looks tired on the head." },
      { id: 19946, of: 25, wears: 10059, card: "poncho-xy203", title: "Lucario Poncho Pikachu", flavor: "It wears Mega Lucario's blue hood and red-tipped sleeves, and stands like a fighter whenever anyone is watching." },
      { id: 19947, of: 25, wears: 10071, card: "poncho-xy203", title: "Slowbro Poncho Pikachu", flavor: "A pink Mega Slowbro poncho with a grey shell on the back. It takes a very long time to notice that it is wearing it." },
      // The Mega Battle Play Point cards (2016): four, and three.
      { id: 19948, of: 25, wears: 10068, card: "poncho-xy274", title: "Gallade Poncho Pikachu", flavor: "Mega Gallade's green crest and white cape. It sweeps the cape about with great dignity and trips on it." },
      { id: 19949, of: 25, wears: 10045, card: "poncho-xy274", title: "Ampharos Poncho Pikachu", flavor: "A yellow Mega Ampharos poncho with a white mane and a glowing red bead on its tail. Its cheeks and the bead light up together." },
      { id: 19950, of: 25, wears: 10052, card: "poncho-xy274", title: "Mawile Poncho Pikachu", flavor: "Two great Mega Mawile jaws hang from the back of its hood. It is very sweet, and the jaws are very not." },
      { id: 19951, of: 25, wears: 10088, card: "poncho-xy275", title: "Lopunny Poncho Pikachu", flavor: "Mega Lopunny's long ears and fluffy cream cuffs. It hops instead of walking whenever it is wearing them." },
      { id: 19952, of: 25, wears: 10075, card: "poncho-xy275", title: "Diancie Poncho Pikachu", flavor: "A pink Mega Diancie poncho set with little gems that catch the light. It insists on being called Princess." },
      { id: 19953, of: 25, wears: 10051, card: "poncho-xy275", title: "Gardevoir Poncho Pikachu", flavor: "Mega Gardevoir's long white gown, gathered up so it can run. It twirls whenever the wind gets under it." },
      // The Alolan Vulpix and Vulpix Special Box (2017).
      { id: 19954, of: 25, wears: 37, card: "poncho-sm038", title: "Vulpix Poncho Pikachu", flavor: "A russet Vulpix poncho with six curled tails bobbing behind it. It chases them round and round." },
      { id: 19955, of: 25, wears: 10103, card: "poncho-sm037", title: "Alolan Vulpix Poncho Pikachu", flavor: "A snow-white Alolan Vulpix poncho with six pale curls of tail. Its breath puffs white even on warm days." },
      /* The Hiroshima Special Box (2015): Magikarp and Gyarados, the same series
         named "Pretend" on the card (asked for, 2026-10-29), and the red Gyarados
         Pokemon Shuffle dressed it in. Ids past the hunt's: a look's place follows
         its id, so the hunt never moves. */
      { id: 19967, of: 25, wears: 129, card: "poncho-xy150", title: "Magikarp Poncho Pikachu", flavor: "A bright red Magikarp poncho, the fish's own gaping mouth framing its face. It flops about on dry land and is very proud of the splash it makes." },
      { id: 19968, of: 25, wears: 130, card: "poncho-xy151", title: "Gyarados Poncho Pikachu", flavor: "It evolved its Magikarp poncho into a Gyarados one overnight. It glares like a sea serpent, and then giggles." },
      // RARE: the red one, as rare as a red Gyarados in a lake.
      { id: 19969, of: 25, wears: 130, rare: 0.25, title: "Shiny Gyarados Poncho Pikachu", flavor: "The red Gyarados poncho from the lake of rage. Only a few Pikachu have ever been seen in it, and every one of them was furious about something." },
      // Sold only as figures and keychains, never printed.
      { id: 19956, of: 25, wears: 10066, title: "Sableye Poncho Pikachu", flavor: "Mega Sableye's great red gem held out in front like a shield. Its eyes glitter in the dark under the hood." },
      { id: 19957, of: 25, wears: 10067, title: "Altaria Poncho Pikachu", flavor: "A fluffy cloud of a Mega Altaria poncho. It naps on the softest part and calls it a bed." },
      { id: 19958, of: 25, wears: 10046, title: "Scizor Poncho Pikachu", flavor: "A red Mega Scizor poncho with two pincer mittens. It snaps them at everything, very politely." },
      // Our own: the poncho the Center never made.
      { id: 19965, of: 25, wears: 10038, title: "Gengar Poncho Pikachu", flavor: "A purple Mega Gengar poncho with a wide stitched grin. It hides in shadows and giggles, and the giggle gives it away." },
    ],
    /* THE SPECIAL ONE: the other way round - Mew in a Pikachu poncho. Twenty
       ponchos caught and the next meeting in the Safari Zone is it. */
    hunt: { id: 19966, of: 151,
      title: "Pikachu Poncho Mew", medal: "mischief", name: "Pink Mischief", again: 25, area: "safari",
      flavor: "It borrowed a Pikachu poncho from the rack and wears it back to front, the hood's ears flopping over its eyes. When you call it a Pikachu it giggles and vanishes.",
      words: {
        token: "Poncho Stamp", tokens: "Poncho Stamps", due: "Something pink is in the Safari Zone", rise: "A PINK SHIMMER",
        falls: "Mew giggles and slips away...", fade: "MEW SLIPS AWAY", back: "it will come back to play",
        run: "Mew slips away if you run",
      },
    },
  },
  /* EEVEE PONCHO PARADE (2026-10-30, asked for: "part 2 of the Poncho event"):
     the parade's second week - Eevee in its eight evolutions' ponchos, the
     Pokemon Center's 2017 campaign printed on SM-P 137-144 (the promo set
     data/cards/sets/eponcho.js), and nine of ours: Pikachu's, Ditto's,
     Dragonite's, Alcremie's, Greninja's and Butterfree's (Cubone and Mimikyu bring
     the Ground and Ghost maps a poncho), and Ho-Oh, Lugia and Snorlax as the
     rare three - never a shiny poncho
     (asked for: every look already rolls the Shiny tier). It roams like the
     Pikachu week and shares its shelf, so a Poncho Honey bought then still
     works. Its hunt is Mew again, back in the Safari Zone - it has swapped
     last week's Pikachu poncho for an Eevee one (asked for). */
  {
    id: "eponchos",
    name: "Eevee Poncho Parade",
    title: "Poncho Stylist",
    emblem: "🎀",
    shelf: "ponchos",
    // Mew over the bunting; the Eeveelutions walk.
    drift: [151],
    poster: "1240 / 692",
    evolves: false,
    roam: true,
    daytime: true,
    share: 1 / 12,
    checkin: { weekday: 5, items: { "poncho-honey": 1 } },
    // The week after the Pikachu one.
    start: "20261115",
    end: "20261121",
    lore: "The Pikachu have handed the ponchos back - and the Eevee were waiting at the rack. This week they are out in their evolutions' ponchos: a Vaporeon fin, Jolteon's spikes, Sylveon's ribbons trailing in the wind. Each turns up where its poncho's Pokémon would live, so the Flareon ones are by the volcano and the Glaceon ones out on the ice. A few wear something else entirely. Catch one that was printed on a card and the card is yours. And the pink one from last week is back in the Safari Zone - it has swapped its Pikachu poncho for one with long brown ears.",
    looks: [
      // The 2017 campaign: one card each, Kouki Saitou's.
      { id: 19970, of: 133, wears: 134, card: "eponcho-sm137", title: "Vaporeon Poncho Eevee", flavor: "A blue Vaporeon poncho with a frilled fin hood and a fish tail trailing behind. It flops into every puddle it passes, on purpose." },
      { id: 19971, of: 133, wears: 135, card: "eponcho-sm138", title: "Jolteon Poncho Eevee", flavor: "A spiky yellow Jolteon poncho. The spikes are soft, but it puffs them up anyway whenever anyone gets close." },
      { id: 19972, of: 133, wears: 136, card: "eponcho-sm139", title: "Flareon Poncho Eevee", flavor: "A fiery Flareon poncho with a great fluffy cream collar. It is far too warm in it and refuses to take it off." },
      { id: 19973, of: 133, wears: 196, card: "eponcho-sm140", title: "Espeon Poncho Eevee", flavor: "A lilac Espeon poncho with a red gem on the hood. It stares at things very hard, hoping they will float." },
      { id: 19974, of: 133, wears: 197, card: "eponcho-sm141", title: "Umbreon Poncho Eevee", flavor: "A black Umbreon poncho with yellow rings that glow at dusk. It only comes out properly once the sun is low." },
      { id: 19975, of: 133, wears: 470, card: "eponcho-sm142", title: "Leafeon Poncho Eevee", flavor: "A cream Leafeon poncho with a leaf on the hood and a leaf for a tail. It naps in sunny patches and calls it photosynthesis." },
      { id: 19976, of: 133, wears: 471, card: "eponcho-sm143", title: "Glaceon Poncho Eevee", flavor: "An icy blue Glaceon poncho with diamond-patterned flaps. Its breath frosts the air even in the sun." },
      { id: 19977, of: 133, wears: 700, card: "eponcho-sm144", title: "Sylveon Poncho Eevee", flavor: "A pink and white Sylveon poncho with ribbon feelers that trail behind it. It wraps them round anyone it likes." },
      // Our own: the rare three - two legends' ponchos and Eevee's old Let's Go partner.
      { id: 19978, of: 133, wears: 250, rare: 0.25, title: "Ho-Oh Poncho Eevee", flavor: "A rainbow-feathered Ho-Oh poncho with a golden crest. Wherever it walks, people swear they saw a rainbow." },
      { id: 19979, of: 133, wears: 249, rare: 0.25, title: "Lugia Poncho Eevee", flavor: "A silver-white Lugia poncho with blue fins down the back. It hums to itself, and the wind seems to hum back." },
      { id: 19980, of: 133, wears: 143, rare: 0.25, title: "Snorlax Poncho Eevee", flavor: "A huge round Snorlax poncho, three sizes too big. It fell asleep in it the moment it put it on, and nobody has the heart to wake it." },
      // ...and two more of ours: the parade's other poncho, and the one that never quite holds its shape.
      { id: 19981, of: 133, wears: 25, title: "Pikachu Poncho Eevee", flavor: "It borrowed a Pikachu poncho from last week's rack. The ears flop, the tail drags, and it sparks with pride anyway." },
      { id: 19982, of: 133, wears: 132, title: "Ditto Poncho Eevee", flavor: "A floppy purple Ditto poncho with a dotted smile. It never sits the same way twice, and nobody can tell who is wearing whom." },
      /* More of ours (asked for, same day). Cubone, Mimikyu, Bellibolt,
         Krookodile, Electivire and Sceptile were drawn up and left out (your
         call) - hence the gaps in the ids. Ids past the hunt's: a look's place
         follows its id, so the hunt never moves. */
      { id: 19986, of: 133, wears: 149, title: "Dragonite Poncho Eevee", flavor: "An orange Dragonite poncho with two little antennae and stubby wings. It flaps them hard and hugs everyone it meets, exactly like the real thing." },
      { id: 19988, of: 133, wears: 869, title: "Alcremie Poncho Eevee", flavor: "A cream Alcremie poncho piled up like a cake, a strawberry on top. It smells sweet, and Pokemon follow it everywhere hoping for a lick." },
      { id: 19989, of: 133, wears: 658, title: "Greninja Poncho Eevee", flavor: "A navy Greninja poncho with a long pink tongue wound round its neck for a scarf. It throws itself into the bushes like a ninja and lands nose first." },
      { id: 19993, of: 133, wears: 12, title: "Butterfree Poncho Eevee", flavor: "A purple Butterfree poncho with two great white wings. It flutters them on every breeze and leaves a trail of glittering dust." },
      // The legendary birds, rare like the three above (2026-10-31, asked for).
      { id: 19994, of: 133, wears: 144, rare: 0.25, title: "Articuno Poncho Eevee", flavor: "An icy blue Articuno poncho with a long ribbon of a tail. Snow starts falling wherever it sits down, and it never notices." },
      { id: 19995, of: 133, wears: 145, rare: 0.25, title: "Zapdos Poncho Eevee", flavor: "A spiky yellow Zapdos poncho that crackles in the wind. Its fur has stood on end since the day it put it on." },
      { id: 19996, of: 133, wears: 146, rare: 0.25, title: "Moltres Poncho Eevee", flavor: "A blazing Moltres poncho with a tail of pixel flames. It is warm to hug, and it knows it." },
    ],
    /* THE SPECIAL ONE: Mew again, in an Eevee poncho now. Twenty ponchos
       caught and the next meeting in the Safari Zone is it. */
    hunt: { id: 19983, of: 151,
      title: "Eevee Poncho Mew", medal: "quickchange", name: "Quick Change", again: 25, area: "safari",
      flavor: "It gave the Pikachu poncho back and took an Eevee one off the rack instead, the long ears flopping over its eyes. It giggles at its own disguise - and is gone before you can say which Pokemon it is.",
      words: {
        token: "Poncho Stamp", tokens: "Poncho Stamps", due: "Something pink is in the Safari Zone again", rise: "A PINK SHIMMER",
        falls: "Mew giggles and slips away...", fade: "MEW SLIPS AWAY", back: "it will come back to play",
        run: "Mew slips away if you run",
      },
    },
  },
  /* GRATEFUL HARVEST (Thanksgiving week, asked for 2026-11-04; built 2026-11-19
     once its badge was drawn): a country harvest festival by daylight. Eleven
     lines dress and evolve in costume, the feast table and the farm are seven
     one-of-a-kind catches, and Turkey-Tail Unfezant is met in Pidove's place
     too. Its hunt is Shaymin, the Gratitude Pokemon, in the flowers of Route
     117. THE FIRST IDS PAST 20000 (the invite's four took the last under it):
     trading.sql's species bound rose to 30000 with it - re-apply trading.sql. */
  {
    id: "harvest",
    name: "Grateful Harvest",
    title: "Grateful Heart",
    emblem: "🌾",
    shelf: "harvest",
    // Over the fields: Unfezant, a Flapple on the wind and a Combee.
    drift: [521, 841, 415],
    poster: "1240 / 832",
    daytime: true,
    checkin: { weekday: 5, items: { "harvest-honey": 1 } },
    start: "20261122",
    end: "20261128",
    lore: "The fields are in, and the whole countryside has come to the festival. Skwovet carry home sacks of acorns, Smoliv pick the olive groves, Wooloo wait for their prize rosettes and Mudbray haul the hay. Snorlax has already found the feast table. Every costumed Pokémon grows up in its costume, so a basket-carrying Applin may yet bake a pie. And out in the flowers of Route 117, something small is saying thank you.",
    looks: [
      { id: 20001, of: 819, title: "Acorn-Sack Skwovet", flavor: "It drags a sack of acorns twice its size and has stuffed both cheeks for the walk home. It will forget where it buried half of them." },
      { id: 20002, of: 820, on: 819, title: "Acorn-Sack Greedent", flavor: "Its basket is heaped with acorns and berries, and a sprig of wheat sticks out of its tail. It is saving them all for later. Later never comes." },
      { id: 20003, of: 928, title: "Olive-Picker Smoliv", flavor: "Its apron pocket holds three olives it picked itself. It checks on them every few minutes." },
      { id: 20004, of: 929, on: 928, title: "Olive-Picker Dolliv", flavor: "A basket of green and purple olives swings from its arm. The oil it gives off smells of sunshine and the grove." },
      { id: 20005, of: 930, on: 928, title: "Olive-Picker Arboliva", flavor: "The grove's oldest picker, crowned in wheat and olive leaves. It shares its basket with anyone who stops to say thank you." },
      // Miltank is 0.2% of its best map: every one met is dressed (`rare` 3, as the Haunting's Plague Doctors).
      { id: 20006, of: 241, rare: 3, title: "Milk-Churn Miltank", flavor: "It brought a churn of warm milk to the festival and pours a cup for every tired picker. Nobody leaves the barn thirsty." },
      { id: 20007, of: 840, title: "Harvest-Basket Applin", flavor: "It hides in a little basket of apples and waits to be picked. It has been taken home by mistake four times this week." },
      { id: 20008, of: 842, on: 840, title: "Apple-Pie Appletun", flavor: "Its back has become a lattice-topped apple pie, still warm from the oven. It lets everyone have a slice, and the pie never runs out." },
      { id: 20009, of: 841, on: 840, title: "Cider-Press Flapple", flavor: "It wears a cider-barrel hoop for a belt and carries a bottle of golden cider. It flies between the orchards, tasting every press." },
      { id: 20010, of: 420, title: "Cherry-Picker Cherubi", flavor: "It holds a little bucket of cherries and wears a straw hat on its bigger cherry. It cannot tell its own cherries from the ones it picked." },
      { id: 20011, of: 421, on: 420, title: "Cherry-Picker Cherrim", flavor: "A sunbonnet keeps its petals shut until the sun comes out over the orchard. Then it opens and sings to the trees." },
      { id: 20012, of: 650, title: "Chestnut-Roast Chespin", flavor: "It sells roasted chestnuts from a paper cone and eats one for every two it sells. Business is slow." },
      { id: 20013, of: 651, on: 650, title: "Chestnut-Roast Quilladin", flavor: "It shakes its iron pan over the coals, and the chestnuts pop and crack. The smell brings the whole festival to its stall." },
      { id: 20014, of: 652, on: 650, title: "Chestnut-Roast Chesnaught", flavor: "The chestnut seller at the festival gate, with a flat cap and a tray strapped to its chest. It roasts them on its own warmth." },
      { id: 20015, of: 926, title: "Baker Fidough", flavor: "It sits by the oven in a little baker's hat, waiting for its loaf to rise. It is rising too." },
      { id: 20016, of: 927, on: 926, title: "Baker Dachsbun", flavor: "It carries a tray of harvest rolls on its back to every table. The rolls smell exactly like it does." },
      { id: 20017, of: 191, title: "Cornhusk Sunkern", flavor: "A bonnet of corn husks keeps the sun off it. It is too small to see over the corn, so it waits for the corn to come to it." },
      { id: 20018, of: 192, on: 191, title: "Cornhusk Sunflora", flavor: "It carries a basket of corn and sunflower seeds and turns to follow the sun across the fields all afternoon." },
      { id: 20019, of: 831, title: "Shearing-Day Wooloo", flavor: "It won best in show at the county fair and has not stopped rolling around the barn to show everyone the rosette." },
      { id: 20020, of: 832, on: 831, title: "Shearing-Day Dubwool", flavor: "First prize again. A skein of its own spun wool hangs from one horn, and it stands very still so everyone can admire it." },
      { id: 20021, of: 749, title: "Hay-Cart Mudbray", flavor: "It carries a bale of hay on its back and refuses help with it. It has been carrying the same bale since sunrise." },
      { id: 20022, of: 750, on: 749, title: "Hay-Cart Mudsdale", flavor: "It hauls two great bales from the far fields to the barn without a rest. The farmers say it does the work of ten carts." },
      { id: 20023, of: 415, title: "Beekeeper Combee", flavor: "Three little beekeepers under one veil. They argue all day about whose turn it is to carry the honey." },
      { id: 20024, of: 416, on: 415, title: "Beekeeper Vespiquen", flavor: "The queen of the apiary, her veil pushed back like a crown. She gives the first jar of the year's honey to the festival." },
      { id: 20025, of: 521, on: 519, title: "Turkey-Tail Unfezant", flavor: "It fanned its tail out in harvest colours and struts round the festival like it owns the place. Nobody has told it otherwise." },
      /* One of a kind: the feast table, and the farm. Snorlax and Diggersby are
         full-grown, so each is met in its line's first stage's place too (`on`). */
      { id: 20026, of: 143, on: 446, title: "Feast-Day Snorlax", flavor: "It sat down at the feast table in a napkin bib, and the table has been empty ever since. It is still waiting for dessert." },
      { id: 20027, of: 1, title: "Stuffed-Bulb Bulbasaur", flavor: "Its bulb is stuffed with herbs and harvest greens and smells like a holiday kitchen. It is very proud of it." },
      { id: 20028, of: 4, title: "Roast-Master Charmander", flavor: "It roasts sweet potatoes and marshmallows over its own tail, very carefully. It has only burnt the oven mitts twice." },
      { id: 20029, of: 7, title: "Cranberry-Bog Squirtle", flavor: "It wades through the flooded bog in waders, raking up the floating cranberries. It eats more than it rakes." },
      { id: 20030, of: 83, title: "Leek-Harvest Farfetch'd", flavor: "Its own leek won a ribbon at the fair, and it carries a sack of the rest home on its back. It will not let anyone cook the prize one." },
      { id: 20031, of: 660, on: 659, title: "Potato-Dig Diggersby", flavor: "It digs up a whole row of potatoes with its ears in one go, carrots and all. The farmers just follow it with baskets." },
    ],
    /* THE SPECIAL ONE: Shaymin, the Gratitude Pokemon, in Route 117's flowers -
       one of every costume caught and the next meeting there is it. */
    hunt: { id: 20032, of: 492,
      title: "Gracidea Shaymin", medal: "gratitude", name: "Gratitude", again: 25, area: "route117",
      flavor: "It came down to the festival with a Gracidea flower to give away, and it says thank you to every Pokémon it meets. Where it rests, the harvest grows back.",
      words: {
        token: "Gracidea Flower", tokens: "Gracidea Flowers", due: "Something is blooming on Route 117", rise: "THE FLOWERS BLOOM",
        falls: "Shaymin scatters petals and is gone...", fade: "SHAYMIN FLOATS AWAY", back: "it will bloom again",
        run: "Shaymin floats away if you run",
      },
    },
  },
  /* THE ROYAL TOURNAMENT (asked for 2026-11-04; built 2026-11-20 once its
     drawings were in): the castle opens its gates and the realm turns up in
     armour. Six lines dress and evolve in costume - the Chess Guard, the
     Crown Regalia, the Castle Watch, the Dragon Knights, the Royal Court and
     the King's Line - and thirteen one-of-a-kind catches fill the stands,
     Black Knight Absol the rare one. Its hunt is High King Calyrex (Zacian
     was drawn first and replaced, your call), in Monsoon Trail's woods. */
  {
    id: "knights",
    name: "Royal Tournament",
    title: "Royal Knight",
    emblem: "👑",
    shelf: "knights",
    // Over the lists: the wandering knight, the herald and the dragon.
    drift: [823, 441, 6],
    poster: "1240 / 827",
    daytime: true,
    checkin: { weekday: 5, items: { "knight-honey": 1 } },
    // Nov 29 - Dec 5 until 2026-12-01: it was not deployed in time, so it opens the day after.
    start: "20261202",
    end: "20261208",
    lore: "Once a year the old castle raises its banners and every Pokémon of the realm comes to compete. Pawns march onto a giant chessboard, a sword waits in its stone for whoever can draw it, the gate itself stands guard, and the queen watches from her balcony with her champion at her side. Every costumed Pokémon grows up in its armour, so a little squire may yet ride a dragon. Win enough favour and the High King comes down to the woods of Monsoon Trail to see who is worthy.",
    looks: [
      // The Chess Guard: the pawn, the bishop and the king.
      { id: 20040, of: 624, title: "Pawn Guard Pawniard", flavor: "The youngest pawn on the board. It marches one square at a time and dreams of reaching the far side, where pawns become something more." },
      { id: 20041, of: 625, on: 624, title: "Bishop Guard Bisharp", flavor: "It only ever moves on the diagonal and is very strict about it. The pawns are a little afraid of it." },
      { id: 20042, of: 983, on: 624, title: "King Guard Kingambit", flavor: "The king of the Chess Guard. It moves one square at a time too, but everyone else moves to protect it." },
      // The Crown Regalia: the sword in the stone.
      { id: 20043, of: 679, title: "Stone-Drawn Honedge", flavor: "It waited in its stone for a hundred years for someone worthy. Then it got bored and pulled itself out." },
      { id: 20044, of: 680, on: 679, title: "Regalia Doublade", flavor: "Two ceremonial swords that hang crossed above the throne. They argue about which of them is the real one." },
      { id: 20045, of: 681, on: 679, title: "Regalia Aegislash", flavor: "The crown's own sword and shield. Whoever it chooses is crowned; so far it has chosen nobody." },
      // The Castle Watch: the walls and the gate.
      { id: 20046, of: 304, title: "Watch Recruit Aron", flavor: "A brand-new recruit with a lantern almost as big as itself. It has eaten two of its helmets already." },
      { id: 20047, of: 305, on: 304, title: "Wall Sentry Lairon", flavor: "It walks the castle walls all night with its lantern, headbutting anything that looks like a siege ladder." },
      { id: 20048, of: 306, on: 304, title: "Gatekeeper Aggron", flavor: "It keeps every key to the castle on one great iron ring. Nobody gets in, and lately nobody gets out either." },
      // The Dragon Knights: the squire who became the dragon's knight.
      { id: 20049, of: 4, title: "Squire Charmander", flavor: "It polishes the knights' armour by the light of its own tail and practises sword strokes with a wooden stick." },
      { id: 20050, of: 5, on: 4, title: "Knight Charmeleon", flavor: "Newly knighted and very proud of it. It challenges everyone to a duel, including the castle's walls." },
      { id: 20051, of: 6, on: 4, title: "Dragon Knight Charizard", flavor: "The squire grew up and became the dragon. It wears its silver armour into battle and carries the realm's banner over the lists." },
      // The Royal Court: the page, the dancer, the queen and her champion.
      { id: 20052, of: 280, title: "Court Page Ralts", flavor: "It carries the queen's train and senses her moods before she does. It always knows when to fetch tea." },
      { id: 20053, of: 281, on: 280, title: "Court Dancer Kirlia", flavor: "It dances at every royal ball, and the whole court dances with it whether it means to or not." },
      { id: 20054, of: 282, on: 280, title: "Queen Gardevoir", flavor: "The queen of the realm, watching the tournament from her balcony. She already knows who will win, and she will not say." },
      { id: 20055, of: 475, on: 280, title: "Sir Gallade", flavor: "The queen's champion. It has sworn to defend her honour, and has never once been asked to." },
      // The King's Line: the prince who grew into the crown.
      { id: 20056, of: 32, title: "Crown Prince Nidoran", flavor: "Heir to the throne, with a crown that keeps sliding off its horn. It is practising its royal wave." },
      { id: 20057, of: 33, on: 32, title: "Crown Prince Nidorino", flavor: "Old enough to joust now, and it will tell you so. It charges at anything that does not bow." },
      { id: 20058, of: 34, on: 32, title: "King Nidoking", flavor: "The prince grew into the crown - the King's Rock, worn proudly between its ears. It rules with one stomp." },
      /* One of a kind: the tournament's knights, the court and the stands. A
         full-grown one is met in its line's first stage's place too (`on`). */
      { id: 20059, of: 589, on: 588, title: "Jousting Escavalier", flavor: "It rides into the lists lance-first and has never once been unhorsed. It has never once had a horse either." },
      { id: 20060, of: 865, on: 83, title: "Tournament Sirfetch'd", flavor: "It brought its own leek lance and shield to the tournament and challenges every knight it meets. It wins more than you would think." },
      { id: 20061, of: 78, on: 77, title: "Royal Steed Rapidash", flavor: "The king's own steed, its mane braided with ribbons. It carries its rider through the lists faster than the eye can follow." },
      { id: 20062, of: 9, on: 7, title: "Siege Cannon Blastoise", flavor: "The castle's siege engine. It fires water at the attackers, and in summer at anyone who looks too hot." },
      { id: 20063, of: 122, on: 439, title: "Court Jester Mr. Mime", flavor: "It mimes a wall, and the guards walk round it. It mimes a door, and the guards walk through it." },
      { id: 20064, of: 39, on: 174, title: "Court Bard Jigglypuff", flavor: "It sings ballads of the tournament's heroes and carries a quill to draw on anyone who falls asleep during them." },
      { id: 20065, of: 441, title: "Royal Herald Chatot", flavor: "It announces every knight who enters the lists, and remembers every name. It does the trumpet part itself." },
      { id: 20066, of: 655, on: 653, title: "Court Sorceress Delphox", flavor: "The court's own sorceress. It reads the tournament's winner in the flame of its wand and keeps the answer to itself." },
      { id: 20067, of: 53, on: 52, title: "Queen's Cat Persian", flavor: "The queen's favourite, sitting on a small pile of Pay Day coins it insists are its own. It is not wrong." },
      { id: 20068, of: 823, on: 821, title: "Knight Errant Corviknight", flavor: "A wandering knight who flies from castle to castle, looking for a quest. It found this tournament by following the banners." },
      { id: 20069, of: 724, on: 722, title: "Royal Archer Decidueye", flavor: "The captain of the castle's archers. It never misses, and it never says where it is shooting from." },
      { id: 20070, of: 668, on: 667, title: "Heraldic Lion Pyroar", flavor: "The lion on the royal banner, come to life. It struts round the lists, and the banners turn to follow it." },
      // The rare one.
      { id: 20071, of: 359, rare: 0.25, title: "Black Knight Absol", flavor: "A knight in black armour who rides in unannounced and wins every joust. It only ever appears when something is about to go wrong." },
    ],
    /* THE SPECIAL ONE: Calyrex, the King of Bountiful Harvest, come to his own
       tournament - one of every costume caught and the next meeting in
       Monsoon Trail's woods is it. */
    hunt: { id: 20072, of: 898,
      title: "High King Calyrex", medal: "highking", name: "High King", again: 25, area: "woods",
      flavor: "The High King of the realm, come down from the clouds to watch his tournament. He grants his favour to the worthy - and he has been watching you.",
      words: {
        token: "Royal Favour", tokens: "Royal Favours", due: "The High King waits in Monsoon Trail", rise: "THE KING APPROACHES",
        falls: "Calyrex rides back into the clouds...", fade: "THE KING RIDES AWAY", back: "he will return to judge again",
        run: "Calyrex rides away if you run",
      },
    },
  },
];

/* THE STARFORGED FOUR (asked for, 2026-11-05: "epic Pokemon rewards ... can only
   be claimed thru friend invite", the most famous ones). Built as event looks
   and outside every count of the Pokedex, but this is NO DATED EVENT and not in
   EVENTS: no days, no meeting, no hunt, no evolution row. Each is `friends`
   friends who got going (referral.js, the server's `my_referrals`), and they
   stay home: never sold or converted (`keeper`), never traded (`tradeable`, and
   the server's `invite_only()`, held equal by check.mjs).
   A look's place follows its id across events (dex.js), so a later event's looks
   go after these. These four take the last ids under trading.sql's 20000: a
   later event needs that limit raised first. */
export const [INVITE] = [
  {
    id: "friends",
    name: "Invite Friends",
    title: "Starforged",
    looks: [
      { id: 19997, of: 25, friends: 1, title: "Starforged Pikachu", flavor: "Its cape was cut from the night sky and pinned with a star that fell the day it made a friend. Nobody has ever met one alone." },
      { id: 19998, of: 6, friends: 3, title: "Starforged Charizard", flavor: "Its armour was hammered out of a fallen star, and its tail burns comet blue. Three friends lit that flame." },
      { id: 19999, of: 150, friends: 5, title: "Starforged Mewtwo", flavor: "It answers to no one, yet it wears the crown the night sky gave it. Five friends is more than it ever expected to have." },
      { id: 20000, of: 493, friends: 10, title: "Starforged Arceus", flavor: "It made the stars, and ten friends gathered them into a mantle. The sun and moon follow it wherever it goes." },
    ],
  },
];
/* POKOPIA FORMS (2026-11-19, asked for: "add these pokemons to our dex"): seven
   special forms from Pokemon Pokopia, drawn as our own Gen 3 sprites
   (art/events/pokopia, reports/Pokopia forms prompts.md). Built as event looks -
   outside every count of the Pokedex, never a battle - but in no EVENTS week:
   no days, no hunt, no title. They are met ALL YEAR, a rare swap for their
   species (events.js `pokopiaLook`, POKOPIA_SHARE times `rare`), a later stage
   `on` its line's base as an event's is (your call: rare wild forms, always on).
   Tradeable like any event look. Ids past the Grateful Harvest's. */
export const [POKOPIA] = [
  {
    id: "pokopia",
    name: "Pokopia",
    looks: [
      { id: 20033, of: 465, on: 114, title: "Professor Tangrowth", flavor: "It lectures every Pokémon that stops to listen, pointer in hand, and keeps its notes on a shiny disc at the top of its head. Its hair has gone white from thinking." },
      { id: 20034, of: 25, title: "Peakychu", flavor: "A Pikachu whose colour has all washed out. It looks a little peaky, but it is cheerful about it, and it gets its spark back slowly in the sun." },
      { id: 20035, of: 143, on: 446, title: "Mosslax", flavor: "It slept in one place for so long that moss grew all over it, and a flower came up on its head. Small Pokémon nest in its coat." },
      // Smeargle is a third of a percent of its best map: five times the share, so it can be found.
      { id: 20036, of: 235, rare: 5, title: "Smearguru", flavor: "The master painter. Its tail is a brush as big as it is, and every Pokémon in town has a splash of its paint somewhere." },
      { id: 20037, of: 479, title: "DJ Rotom", flavor: "Rotom moved into a stereo and refuses to leave. The music changes with its mood, and its mood is always party." },
      { id: 20038, of: 820, on: 819, title: "Chef Dente", flavor: "It wears a cooking pot for a hat and has a utensil for every dish. It cooks more than anyone could eat, and then eats it." },
      { id: 20039, of: 959, on: 957, title: "Tinkmaster", flavor: "It rebuilt its hammer with a wrench and every scrap it could find. There is nothing it cannot fix, or flatten." },
    ],
  },
];
export const eventById = (id) => (id === INVITE.id ? INVITE : id === POKOPIA.id ? POKOPIA : EVENTS.find((ev) => ev.id === id));
