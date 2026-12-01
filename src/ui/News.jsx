/* WHAT'S NEW. Four systems arrived at once and the game said so nowhere a
   returning player would look - the only record was a tip that fired when one
   happened to you. Newest first; add an entry at the TOP and give it a new id,
   and the menu's dot comes back for everybody who has not read it.

   "Seen" is a per-device convenience, so it lives in localStorage and not in
   the save: it must never be a reason to migrate a collection, and it is
   wrapped because storage can throw (private windows, blocked site data).

   SHORT AND SCANNABLE (2026-09-30, reported as long and boring to read): an
   entry is one emoji and a title, its items a line each - the headline, not
   the design notes. The two newest open; the rest are a row each, opened by
   a tap. */
import { useEffect, useState } from "react";
import { useModalLock, useDismiss } from "./modal.js";

export const NEWS = [
  {
    id: "2026-11-19-pokopia",
    icon: "🌿",
    date: "November 2026",
    title: "Pokopia forms in the wild",
    items: [
      ["Seven new forms", "Professor Tangrowth, Peakychu, Mosslax, Smearguru, DJ Rotom, Chef Dente and Tinkmaster."],
      ["Met all year", "A rare swap for their species, wherever it lives. Check the Dex for where to look."],
    ],
  },
  {
    id: "2026-11-20-knights",
    icon: "👑",
    date: "November 2026",
    title: "Coming December 2: Royal Tournament",
    items: [
      ["32 knights and courtiers", "Six lines grow up in armour, from a pawn to the king of the chessboard."],
      ["The court and the lists", "A jousting Escavalier, the queen's cat, a jester, a bard and a Black Knight Absol."],
      ["High King Calyrex", "Catch every costume and he waits in Monsoon Trail's woods."],
    ],
  },
  {
    id: "2026-11-19-harvest",
    icon: "🌾",
    date: "November 2026",
    title: "Coming November 22: Grateful Harvest",
    items: [
      ["31 harvest costumes", "Eleven lines grow up in costume, from acorn sacks to a whole apple pie."],
      ["The feast table", "Snorlax, Bulbasaur, Charmander and Squirtle dressed for dinner, and a turkey-tailed Unfezant."],
      ["Gracidea Shaymin", "Catch every costume and it waits in Route 117's flowers."],
    ],
  },
  {
    id: "2026-11-10-delta-reign",
    icon: "🐉",
    date: "November 2026",
    title: "New cards: Delta Reign",
    items: [
      ["141 new cards", "The newest set is in the Card Shop, with Mega Rayquaza ex as its chase."],
      ["Delta Stream", "Mega Rayquaza ex's Arena card takes 25% less from super-effective hits."],
    ],
  },
  {
    id: "2026-11-05-starforged",
    icon: "🌟",
    date: "November 2026",
    title: "Starforged Pokémon",
    items: [
      ["Four you can't catch", "Starforged Pikachu, Charizard, Mewtwo and Arceus only come from inviting friends."],
      ["Pikachu for you both", "When a friend gets going, you each get one. Keep inviting for the other three."],
    ],
  },
  {
    id: "2026-11-04-candy-trail",
    icon: "🍬",
    date: "November 2026",
    title: "Candy Trail",
    items: [
      ["Hunt one Pokémon", "Open a caught Pokémon in the Dex and spend Rare Candy to meet it far more often on its map."],
      ["Chain it", "A trail makes a Catch Combo much easier to keep going."],
    ],
  },
  {
    id: "2026-11-04-kit-mastery",
    icon: "🏆",
    date: "November 2026",
    title: "Kit Mastery in the Arena",
    items: [
      ["Train your team", "Spend Rare Candy on your Arena team's kits: more damage and shorter cooldowns, ten levels each."],
      ["Where it counts", "Against the CPU, the Ladder and the Gym Circuit. Online and ranked stay fair."],
    ],
  },
  {
    id: "2026-11-04-kinder-packs",
    icon: "🎁",
    date: "November 2026",
    title: "Kinder card packs",
    items: [
      ["More hits", "Every rare pull now comes 1.25x as often, in every set."],
    ],
  },
  {
    id: "2026-10-30-anime-sweep",
    icon: "🎆",
    date: "October 2026",
    title: "Every Arena move has its own look",
    items: [
      ["118 more", "Swift's stars, Swords Dance's ring of blades, Eruption, Whirlpool, Icicle Crash and more."],
      ["Families", "Punches, kicks, throws, powders, songs and drains, each in its own type's colours."],
    ],
  },
  {
    id: "2026-10-30-anime-32",
    icon: "✨",
    date: "October 2026",
    title: "32 more moves redrawn",
    items: [
      ["Shots", "Shadow Ball, Energy Ball, Moonblast, Aura Sphere, Inferno and Leaf Storm, each its own look."],
      ["Charges", "Flare Blitz's fireball, Brave Bird's wings of blue fire, Megahorn's lance of light."],
      ["Self moves", "Protect, Recover, Double Team's copies, Roost's feathers - and Explosion's mushroom cloud."],
    ],
  },
  {
    id: "2026-10-30-anime-all",
    icon: "🎨",
    date: "October 2026",
    title: "Every Arena move in pixel art",
    items: [
      ["Hazards", "Steel spikes, purple Toxic Spikes, floating Stealth Rocks and a silk Sticky Web."],
      ["Evolution", "A pillar of light as it evolves - a rainbow helix for Mega Evolution."],
      ["The rest", "Thrash, Fury Swipes and their kin, Rock Throw's rock, Psychic's blue lift."],
    ],
  },
  {
    id: "2026-10-30-anime-storms",
    icon: "🌪️",
    date: "October 2026",
    title: "Storms and vanishing moves, redone",
    items: [
      ["Blizzard, Petal Blizzard, Heat Wave", "A snowstorm, a storm of petals, shimmering heat - across the whole court."],
      ["Twister", "A tall tornado whirls up round the user."],
      ["Fly, Bounce, Dig, Dive, Phantom Force", "Each leaves and lands its own way - a dive from the sky, a geyser, a dark rift."],
    ],
  },
  {
    id: "2026-10-30-anime-punches",
    icon: "🥊",
    date: "October 2026",
    title: "The elemental punches, redone",
    items: [
      ["Thunder, Fire and Ice Punch", "The fist crackles, blazes or frosts over - then lands in bolts, a fireball or ice crystals."],
      ["X-Scissor, Iron Tail", "A big glowing X across the foe; a steel tail swing that lands with a metal clang."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-8",
    icon: "👁️",
    date: "October 2026",
    title: "Thirty-seven more moves, the anime way",
    items: [
      ["Ghosts", "Lick's tongue, Shadow Sneak rising from the floor, Hex's ghost-fire, Will-O-Wisp."],
      ["Blows", "Dynamic Punch explodes, Head Smash in rock, Sacred Sword's golden blade, Shadow Claw."],
      ["Water and fire", "Muddy Water's wave, Liquidation's splash, Lava Plume, Incinerate."],
      ["Poison and mind", "Venoshock's dripping glob, Belch, Glare's eyes, Dream Eater, Extrasensory."],
      ["And more", "Dark Pulse, Drill Peck, Power Whip, Wood Hammer, Leech Life, Ice Shard and others."],
    ],
  },
  {
    id: "2026-10-30-hunt-again",
    icon: "🎯",
    date: "October 2026",
    title: "The event legendary's hunt, clearer",
    items: [
      ["How to call it", "Catch any 20 costumed Pokémon of the event, then walk in its place."],
      ["Calling it again", "Once you've met it, 25 more costumes bring it back - a Poké Ball for each one caught."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-7",
    icon: "✨",
    date: "October 2026",
    title: "Twenty more moves, the anime way",
    items: [
      ["Close Combat, Superpower, Foul Play", "A flurry of blows; a towering red aura; a foe wrapped in darkness."],
      ["Dazzling Gleam, Hyper Voice", "A burst of pink-white light and stars; jagged rings of sound."],
      ["Flash Cannon, Psyshock, Brine", "A polished steel beam, psychic shards, a ball of salt water."],
      ["Seed Bomb, Magical Leaf, Sleep Powder", "Seeds that pop, leaves of many colours, a drifting cloud."],
      ["And more", "Dragon Tail, Last Resort, Amnesia, Rapid Spin, Synthesis, Scratch, Nuzzle, Acrobatics, U-turn."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-6",
    icon: "🪨",
    date: "October 2026",
    title: "Twenty more moves, the anime way",
    items: [
      ["Stone Edge, Giga Impact, Outrage", "Stones jut up round the foe; a violet-orange charge; a blazing red rampage."],
      ["Night Slash, Leaf Blade, Metal Claw", "A dark crescent, a green crescent, three silver streaks."],
      ["Zap Cannon, Power Gem, Hurricane", "A crackling ball down the beam, glittering gems, a whirling tornado."],
      ["Agility, Iron Defense, Flame Charge", "Orange afterimages, a body of steel, a charge wrapped in flames."],
      ["And more", "Bug Bite, Poison Jab, Bug Buzz, Water Gun, Thrash, Stun Spore, Aerial Ace, Stomp."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-5",
    icon: "🌈",
    date: "October 2026",
    title: "Twenty more moves, the anime way",
    items: [
      ["Take Down, Double-Edge, Body Slam", "Charges with auras and recoil; Body Slam lands with a ground-shaking impact."],
      ["Headbutt, Slam, Slash, Spark", "A knock and circling stars, a tail's whip, white claw streaks, an electric tackle."],
      ["Psybeam, Bubble Beam, Mud Shot", "A rainbow beam, a stream of bubbles, globs of mud."],
      ["Sing, Future Sight, Uproar", "Notes floating to the foe, a pillar of light from above, rings of sound."],
      ["And more", "Fake Out, Wing Attack, Extreme Speed, String Shot, Bulldoze, Harden, Defense Curl."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-4",
    icon: "👻",
    date: "October 2026",
    title: "Eight more moves, the anime way",
    items: [
      ["Astonish, Sucker Punch", "A ghost face looms over the foe; a strike wrapped in dark purple."],
      ["Zen Headbutt, Confusion", "A head glowing blue; eyes that glow and a foe outlined in blue."],
      ["Thunder Wave, Dragon Breath", "Crackling rings of electricity; a green-and-yellow blast."],
      ["Aqua Tail, Icy Wind", "Water spiralling round the swing; a wind full of sparkles."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-3",
    icon: "💫",
    date: "October 2026",
    title: "Eight more moves, the anime way",
    items: [
      ["Tackle, Quick Attack", "A POW star on the blow; a white trail of light to the foe."],
      ["Scary Face, Hypnosis", "Red eyes and a menacing face; violet rings that put the foe to sleep."],
      ["Discharge, Water Pulse", "Bolts fired every way; a water sphere ringed by pulses."],
      ["Ancient Power, Dragon Pulse", "Rocks wrapped in purple; a blue-violet shock wave."],
    ],
  },
  {
    id: "2026-10-30-anime-moves-2",
    icon: "⛰️",
    date: "October 2026",
    title: "Eight more moves, the anime way",
    items: [
      ["Earth Power, Earthquake, Rock Slide", "Gold cracks run to the foe and erupt; the floor heaves; rocks fall from above."],
      ["Hyper Beam, Air Slash, Giga Drain", "An orange beam with pink streaks, spinning saw-discs of air, green energy drained back."],
      ["Iron Head, Dragon Claw", "A head of gleaming steel, and claws that slash in light green."],
    ],
  },
  {
    id: "2026-10-30-anime-moves",
    icon: "🌊",
    date: "October 2026",
    title: "Eight moves, the anime way",
    items: [
      ["Surf, Thunderbolt, Psychic", "Surf rolls out a wave, Thunderbolt leaps from the cheeks, Psychic holds the foe in blue."],
      ["Solar Beam, Fire Blast", "Sunlight gathers into a white-gold beam; Fire Blast burns its 大 on the foe."],
      ["Razor Leaf, Vine Whip, Wild Charge", "Spinning leaves, two lashing vines, and a golden electric charge."],
    ],
  },
  {
    id: "2026-10-30-nightmare-again",
    icon: "🌑",
    date: "October 2026",
    title: "The event legendary comes back",
    items: [
      ["Catch it again", "After you catch it, 8 more costumes bring it back - every visit a new chance at a rare form."],
    ],
  },
  {
    id: "2026-10-30-anime-ultis",
    icon: "💥",
    date: "October 2026",
    title: "The famous ULTIs, the anime way",
    items: [
      ["Sixteen ULTIs", "Blast Burn erupts under the foe, Frenzy Plant's roots burst up, Moonblast calls the moon."],
      ["Water Shuriken", "Ash-Greninja's giant orange shuriken leads the volley."],
      ["One pixel size", "Every move's own art now matches the Pokémon's pixels."],
    ],
  },
  {
    id: "2026-10-29-pixel-hits",
    icon: "✨",
    date: "October 2026",
    title: "Pixel-art moves in the Arena",
    items: [
      ["Every hit", "Sparks, rings and each type's own matter, drawn on the Pokémon's own pixels."],
      ["Every shot", "Pixel trails that shed their type, and move sprites at the Pokémon's own size."],
      ["Streams and beams", "Flamethrower's heat cone, Hydro Pump's foaming jet, crackling bolts."],
      ["Statuses", "A burn flickers up the Pokémon's outline, paralysis crackles, a freeze crusts it in ice."],
      ["Dash, guard, heal", "Afterimages of the real Pokémon, Protect's hex dome that shatters, rising crosses, boost auras."],
      ["Big moments", "Thunder's sky strike scorches the floor, ULTI pillars, and pixel rain, snow and sand."],
    ],
  },
  {
    id: "2026-10-29-honey-rods",
    icon: "🍯",
    date: "October 2026",
    title: "A stronger Spooky Honey, and your choice of rod",
    items: [
      ["Spooky Honey", "Now draws costumed Pokémon to you - about 2 in 5 meetings, on any map with one."],
      ["Switch rods", "At the water, press R or tap Switch rod. Only the Good Rod fishes up Frillish."],
      ["Calmer Arena", "No more camera shake."],
    ],
  },
  {
    id: "2026-10-28-poncho-parade",
    icon: "🧥",
    date: "October 2026",
    title: "Coming November 8: Poncho Parade",
    items: [
      ["23 Poncho Pikachu", "Each on the maps its poncho's Pokémon would live on."],
      ["Real promo cards", "Catch a poncho printed on a card and its Poncho-wearing Pikachu card is yours."],
      ["Something pink", "Catch 20 ponchos and Mew comes out in the Safari Zone - in a Pikachu poncho."],
    ],
  },
  {
    id: "2026-10-28-arena-dynamics",
    icon: "⚡",
    date: "October 2026",
    title: "Arena: combos, tag-ins and the closing ring",
    items: [
      ["Combos pay", "Land a kit's Control move, then its payoff within 3 s: harder hit and a stun."],
      ["Tag in", "Switch right after taking a hit and your next Pokémon comes in striking."],
      ["The ring", "In the last 30 s the court closes in - outside the red line burns."],
      ["Easier on the eyes", "Far less flashing: no more white screens or flickering ULTI panels."],
    ],
  },
  {
    id: "2026-10-28-origin-art",
    icon: "🎨",
    date: "October 2026",
    title: "Origin art after Johto is being redrawn",
    items: [
      ["Our own retro art", "Origin after Johto is being redrawn for Dexora, a few Pokémon at a time."],
      ["Yours stay Origin", "An Origin you hold keeps its tier; until it is redrawn it shows its usual picture."],
    ],
  },
  {
    id: "2026-10-27-arena-gyms",
    icon: "🔥",
    date: "October 2026",
    title: "Arena: the Gym Circuit, and no more charging",
    items: [
      ["The Gym Circuit", "The Arena Ladder now runs every region's leaders, Elite Four and Champion with their top three."],
      ["They match you", "Gym teams fight at your level or theirs, whichever is higher - Lv 100s still meet a fight."],
      ["No charge", "Every move goes the moment you press it."],
      ["Fairer fights", "Hits land softer and no single blow takes over 30% of HP. Type advantage counts again."],
      ["Hold and aim", "Flamethrower, Hydro Pump and every beam pour while held - sweep them onto your foe."],
      ["Signature looks", "Water Shuriken, Aura Sphere and more have their own art, and every ULTI raises its type's pillar."],
    ],
  },
  {
    id: "2026-10-26-haunting",
    icon: "💀",
    date: "October 2026",
    title: "Hallowed Night, week two: The Haunting",
    items: [
      ["From Halloween", "Twenty-three costumes, Oct 31 to Nov 6 - whole lines: Reapers, Plague Doctors, Fortune Tellers and more."],
      ["A new legendary", "Catch twenty costumes and Grim Reaper Giratina is your next meeting in the Pokémon Mansion."],
      ["One week each", "Hallowed Night's first week ends October 30 - catch its costumes and Scarecrow Darkrai before then."],
      ["Dust in your Binder", "Dusting and crafting moved into each set's Binder - the Dust tab is gone."],
    ],
  },
  {
    id: "2026-10-26-one-mart",
    icon: "🛒",
    date: "October 2026",
    title: "One Poké Mart, everywhere",
    items: [
      ["Your wallet on every page", "Money and Rare Candy sit at the top of every tab - tap either to shop."],
      ["The Poké Mart", "Candy, stones, balls, berries, field and battle items in one shop, from any tab."],
      ["Raise in one tap", "Short of candy? Raising a Pokémon buys the rest for you - in the Box, Train and the Arena."],
      ["Hallowed Hunter", "The title now asks for every costume and Scarecrow Darkrai. Tap any title to see it full size."],
    ],
  },
  {
    id: "2026-10-24-arena-cards",
    icon: "🃏",
    date: "October 2026",
    title: "Arena cards, rentals and daily prizes",
    items: [
      ["Arena cards", "Equip up to three of your cards as perks. Gold and each set's chase card are special."],
      ["Rentals", "New to the Arena? Six free fighters to start with - and twelve locked ones to catch."],
      ["Five prizes a level", "Quick battles pay five wins a day on Easy, Normal and Hard, and pay more."],
      ["Melee or Ranged", "Every fighter says which, and the picker filters by it."],
    ],
  },
  {
    id: "2026-10-24-hallowed-wave-two",
    icon: "👻",
    date: "October 2026",
    title: "Seven more costumes for Hallowed Night",
    items: [
      ["One a map", "Hoothoot, Houndour, Poochyena, Snorunt, Golett, Drifloon and Frillish, each on its own map."],
      ["Catch each one", "These don't evolve in costume - every one is a catch of its own."],
      ["All fourteen", "Catch every costume for the Hallowed Hunter title."],
    ],
  },
  {
    id: "2026-10-24-ulti-archetypes",
    icon: "🌋",
    date: "October 2026",
    title: "Fourteen kinds of ULTI and a new fighter select",
    items: [
      ["Every ULTI is its own", "Storms, cannons, rushes, fortresses, domes, heals, power-ups, field takeovers and snares."],
      ["Choose your fighters", "The Arena team picker is a fighting game's character select."],
      ["Grabs and lasting flames", "Vine Whip grabs and throws, Flamethrower leaves fire, Psychic hurls rocks."],
      ["Only real fighters", "Pokémon without Arena animations no longer enter the Arena."],
    ],
  },
  {
    id: "2026-10-23-arena-evolve",
    icon: "🧬",
    date: "October 2026",
    title: "Evolve mid-battle, Mega Evolution and floor events",
    items: [
      ["Evolve in battle", "Land hits to fill the green bar - your Pokémon evolves on the spot."],
      ["Mega Evolution", "Once a match, Mega Evolve any Pokémon whose Mega your Pokédex has."],
      ["Every floor has an event", "Crowd roars, Moon Stones, high tide, eruptions, stampedes and whiteouts."],
      ["Hits that hit", "Bigger numbers, basic attacks with your Pokémon's type, and longer bolts."],
      ["Fairer moves", "Draining, self-boosting and multi-hit moves now wait longer; Recover and Swords Dance too."],
      ["Poké Ball", "Grab one for a helper Pokémon - some strike once, some follow you for a while."],
      ["Wall splats and perfect blocks", "Knock foes into walls for extra damage; Protect just in time to throw a hit back."],
      ["Bigger beams", "Beams are wider and reach further, and every move shows its cooldown in seconds."],
      ["Rest in the ball", "Benched Pokémon slowly heal, up to three quarters of their HP."],
      ["Stronger basics", "Basic attacks hit a little harder."],
      ["Event costumes", "Halloween costumes now turn up as often as the Pokémon they dress."],
      ["Sound effects", "The Arena has sound now - off until you turn it on in the pause menu."],
      ["ULTI Shop refunds", "The first impact-frame sets were withdrawn; anything you bought is refunded."],
    ],
  },
  {
    id: "2026-10-23-ulti-shop",
    icon: "⚡",
    date: "October 2026",
    title: "The ULTI Shop and livelier moves",
    items: [
      ["ULTI Shop", "Buy and equip drawn impact frames for your ULTIs - Pikachu's Thunder is free."],
      ["No more PP", "Moves never run out - each one just waits on its cooldown."],
      ["Dash", "The dodge is now a dash: a quick burst you can still use to slip through attacks."],
      ["Moves you can see", "Psychic lifts and throws, rocks are hurled, beams charge up, Fire Blast bursts into its fire kanji."],
      ["Confusion and Smokescreen", "Confused Pokémon stumble the wrong way; smoke hides whoever stands in it."],
      ["Double Team, alive", "The copies move on their own now."],
    ],
  },
  {
    id: "2026-10-23-arena-roles",
    icon: "🥊",
    date: "October 2026",
    title: "Brawlers, Blasters and a Classic journey",
    items: [
      ["Brawlers and Blasters", "Attack-led Pokémon rush in and hit hard up close; Sp. Atk-led ones fire faster, farther shots."],
      ["Move Tutor in the Arena", "Tap Moves on a team card to teach the moves that suit its role."],
      ["HP you can read", "Every Pokémon carries its HP over its head, and low HP pulses red."],
      ["Classic, gamified", "Each region is now a road to the Champion, with your next battle front and centre."],
    ],
  },
  {
    id: "2026-10-23-arena-ultis",
    icon: "💥",
    date: "October 2026",
    title: "Signature ULTIs, weather and more",
    items: [
      ["Signature ULTIs", "Pikachu calls down Thunder, Charizard Blast Burn - every Pokémon has its own. Roll out of the strikes."],
      ["Weather", "Rain, harsh sun, sandstorms and snow change every match."],
      ["Type combos", "Water on a burn makes blinding steam; Electric on a soaked foe hits harder."],
      ["Fly and Dig", "Vanish from the court and land right on the foe."],
      ["Heat Wave and Blizzard", "They hit the whole court - hide behind cover."],
      ["Shadow clones", "Double Team makes copies that stand beside you. A hit on a copy is a miss."],
      ["Mid-match events", "A legendary may drop a Full Restore, or the lights may go out."],
      ["Battles", "The Arena is back inside Battles - switch between Arena and Classic at the top."],
    ],
  },
  {
    id: "2026-10-23-arena-floor",
    icon: "⚡",
    date: "October 2026",
    title: "Power-ups and clutch moments",
    items: [
      ["Power-ups", "Potions, Full Heals and Shiny Stones drop on the Arena floor - grab them first."],
      ["X items", "Pick up an X Attack, X Speed or X Defense and press G when it counts."],
      ["Clutch", "Both Pokémon nearly down and one winding up? Time slows. Make it count."],
      ["Great to Legendary", "Long combos, counters and perfect dodges get called out - win untouched for a PERFECT."],
      ["Sudden death", "Out of time and level on Pokémon? Everyone drops to 1 HP. Next hit wins."],
      ["ULTI and more", "Surge is now your ULTI, and beams follow your aim while they charge."],
    ],
  },
  {
    id: "2026-10-22-arena-tab",
    icon: "🎮",
    date: "October 2026",
    title: "The Arena gets its own tab",
    items: [
      ["A basic attack", "Hold to attack between your moves - every third hit lands harder."],
      ["Your Arena team", "Pick three just for the Arena with Edit, apart from your League team."],
      ["Easier switching", "Press 1, 2 or 3 to send out that Pokémon. Moves are right click, Q, E and R."],
      ["Phone controls", "A joystick and attack buttons like a mobile battle game. Drag a move to aim it."],
      ["Bigger moves", "Moves charge up, call their name and hit harder on screen."],
    ],
  },
  {
    id: "2026-10-22-streak",
    icon: "🔥",
    date: "October 2026",
    title: "Streaks pay card packs",
    items: [
      ["Your streak, always in sight", "The flame in the top bar counts your days in a row. Tap it for the check-in."],
      ["Packs for showing up", "10 packs on day 10, then 20, 30, 50, 70 and 100 on day 100 - and 100 more every month after."],
      ["The reel picks the sets", "Every 10 packs spin for a set, leaning toward the ones you're furthest from finishing."],
    ],
  },
  {
    id: "2026-10-22-arena",
    icon: "⚔️",
    date: "October 2026",
    title: "The Arena: live battles",
    items: [
      ["Real-time fights", "The Arena tab: move, aim, dodge and switch as it happens, with your team."],
      ["Surge", "Land hits and dodge at the last moment to fill your meter, then press F to power up."],
      ["Arena Ladder", "Ten masters on six arenas, each with its own ground. Beat them in order."],
      ["Battle a friend", "Challenge a friend from the Arena for a live match, on even terms."],
      ["Every Pokémon animated", "Arena Pokémon walk, strike and flinch with sprites by the PMD Sprite Repository."],
    ],
  },
  {
    id: "2026-10-20-looks",
    icon: "🧩",
    date: "October 2026",
    title: "Every look, sooner",
    items: [
      ["New looks first", "Minior, Unown, Flabébé and friends: the one you meet is a look you haven't caught yet."],
      ["Silvally", "No longer legendary-rare: about 1 in 250 on most maps, in that map's own type."],
    ],
  },
  {
    id: "2026-10-20-touches",
    icon: "🌦️",
    date: "October 2026",
    title: "Legends, weather and binders",
    items: [
      ["Weather Institute", "Castform has company: Wingull, Lotad, Swablu, Torkoal, Snover, Rotom and more weather Pokémon."],
      ["Five new card sets", "Darkness Ablaze, Chilling Reign, Fusion Strike, Astral Radiance and Pokémon GO."],
      ["Binder", "A Replace button on every pocket - swap a card without emptying the pocket first."],
      ["Legendaries", "Twice as easy to find - and a White Flute doubles it again."],
      ["Diamond", "Its sparkles now glint on the Pokémon itself."],
    ],
  },
  {
    id: "2026-10-19-hallowed",
    icon: "🎃",
    date: "October 2026",
    title: "Hallowed Night",
    items: [
      ["24 Oct - 7 Nov", "Witch Hat Gastlys, Vampire Zubats and a Pumpkin Mimikyu, in costume where they live."],
      ["Night hunts", "Costumes come out more often at night (20:00-05:00)."],
      ["Event shop", "A Spooky Honey to lure them and a Hallow Ball to catch them."],
      ["Friday check-ins", "Check in on a Friday during the event for 5 Hallow Balls."],
      ["Catch every costume", "The Hallowed Hunter title and a card pack, on the Events board."],
      ["The Nightmare", "Catch 20 costumes, then walk in the Haunted Tower at night..."],
    ],
  },
  {
    id: "2026-10-17-buildings",
    icon: "🏛️",
    date: "October 2026",
    title: "The right buildings",
    items: [
      ["Weather Institute", "Castform and its Sunny, Rainy and Snowy forms live here now - and only here."],
      ["Cinnabar Island", "The Pokémon Mansion stands in its real home - take the ferry."],
      ["Route 10", "The Power Plant's real building, north of Lavender Town and by ferry."],
      ["Minior", "Lives in Mt. Moon now, where the meteors fell - much easier to find."],
      ["Walking perks", "Foragers turn up their type's evolution stone, and four more abilities have a perk."],
    ],
  },
  {
    id: "2026-10-17-ferry",
    icon: "⛴️",
    date: "October 2026",
    title: "All aboard the ferry",
    items: [
      ["The ferry", "Sail from Lilycove City to Kanto - walk into a harbor or a cave mouth to board."],
      ["Three new towns", "Lilycove City, Lavender Town at the Haunted Tower's door, and Four Island at Icefall Cave's."],
      ["Every map joined", "Mt. Moon, Frost Hollow, Tanoby Ruins and Tall Grass are ferry stops."],
      ["All of Route 123", "Its far side is a ferry stop now - land by Mt. Pyre and walk the whole route."],
      ["A clearer Map tab", "Every place has its own logo, and a tap shows where it leads."],
      ["Prices", "A Master Ball costs ¥100,000 now, and road trainers pay a little less."],
    ],
  },
  {
    id: "2026-10-16-routes",
    icon: "🗺️",
    date: "October 2026",
    title: "Two more routes",
    items: [
      ["Route 123", "East off Route 118 - Poison, Fighting and Grass Pokémon, and the Berry Master's House."],
      ["Route 115", "Through Meteor Falls and out of its far mouth - Fighting, Flying and Normal Pokémon."],
      ["Tall Grass is less crowded", "Fairy Pokémon live on Route 117 now."],
      ["Sword & Shield Holo Rares", "No longer count as hits in a pack - Base Set's holos still do."],
    ],
  },
  {
    id: "2026-10-16-mainland",
    icon: "🏙️",
    date: "October 2026",
    title: "The mainland is joined up",
    items: [
      ["Three towns", "Mauville City, Fortree City and Fallarbor Town - walk through them between routes."],
      ["Five new routes", "Routes 113, 114, 117, 118 and 121, each with its own Pokémon to find."],
      ["One connected world", "Walk from Seaside Road to Meteor Falls or the Safari Zone without the Travel menu."],
      ["New homes", "Fairy, Ghost, Rock, Steel and Dragon Pokémon have more places to live."],
    ],
  },
  {
    id: "2026-10-16-inside",
    icon: "🏔️",
    date: "October 2026",
    title: "Caves and buildings to explore",
    items: [
      ["Jagged Pass and the Fiery Path", "Cinderpeak's two caves are real now - and Jagged Pass hides the way into Ember Caldera."],
      ["The Weather Institute", "Monsoon Trail's big building is the real institute, two floors. The Mansion is next door."],
    ],
  },
  {
    id: "2026-10-16-roads",
    icon: "🗺️",
    date: "October 2026",
    title: "Roads between maps",
    items: [
      ["Walk to the next map", "Head east out of Cinderpeak and you walk straight into Mirage Desert."],
      ["A new way in", "Seaside Road's big building is the door to the Power Plant."],
      ["Signposts and a world map", "The map card names the road you are near. Rotom › Map shows every road."],
    ],
  },
  {
    id: "2026-10-16-battlecash",
    icon: "💰",
    date: "October 2026",
    title: "Bigger battle prizes",
    items: [
      ["Trainers by region", "Battles › Trainers lists every trainer class of each region - 175 a day, each with its own Pokémon."],
      ["Almost three times the pay", "Road trainers pay nearly 3x what they did, and League prizes and rematches 50% more."],
    ],
  },
  {
    id: "2026-10-16-versions",
    icon: "💎",
    date: "October 2026",
    title: "Ruby, Sapphire, Fire Red and Leaf Green",
    items: [
      ["Four new rare forms", "Two shining stones, embers off a campfire, and falling leaves. Twenty tiers now."],
      ["Showdown is the rarest", "Then Cadence, then Gold. A rare form overall is exactly as common as before."],
      ["Sharper Showdown", "Small Showdown sprites are redrawn at twice the detail - no more blur."],
      ["Honeys and badges too", "A honey for each new form, and a Pokédex badge for each region in it."],
    ],
  },
  {
    id: "2026-10-16-dexbinder",
    icon: "📖",
    date: "October 2026",
    title: "The Pokédex binder",
    items: [
      ["A pocket for every Pokémon", "Cards › Binder › My binders › New Pokédex binder: #001 to #1025, in order."],
      ["See what's missing", "Empty pockets show the Pokémon that goes there. Tap one to pick from your cards of it."],
      ["Or fill it in one tap", "Fill from my cards files your rarest card of each Pokémon in its empty pocket."],
      ["Choose the rarities", "Tick which rarities Fill may use - only Illustration rares, say. It remembers."],
    ],
  },
  {
    id: "2026-10-15-invite",
    icon: "🎁",
    date: "October 2026",
    title: "Invite friends",
    items: [
      ["Share your link", "You › Invite friends. When a friend gets going, you both get rewards."],
      ["Big rewards", "Ultra Balls, Rare Candy and card packs - and a box or Master Ball at 3, 5 and 10 friends."],
    ],
  },
  {
    id: "2026-10-15-meet",
    icon: "👋",
    date: "October 2026",
    title: "Meet other trainers",
    items: [
      ["Trainers to meet", "The Trainers tab suggests players to add or visit. Shuffle for more."],
      ["Your friends, up front", "Your friends now sit on the Trainers tab, one tap from their card."],
    ],
  },
  {
    id: "2026-10-15-tierdex",
    icon: "🏅",
    date: "October 2026",
    title: "Rare-form Pokédex badges",
    items: [
      ["Complete a region in one tier", "Catch every Kanto Pokémon in Gold - or any of the 16 tiers - for a new badge."],
      ["Claim a booster box", "Each one pays a random set's box and a title like Kanto Gold Dex Master."],
    ],
  },
  {
    id: "2026-10-15-binders",
    icon: "📒",
    date: "October 2026",
    title: "Binders you can hold",
    items: [
      ["Leather binders", "Pick a colour and sew on patches - set logos for dust, gym badges for free."],
      ["Turn the pages", "Pages flip in 3D. Swipe, use the arrows, or drag a card to the edge."],
      ["Drag and drop", "Move cards between pockets. On a phone, hold a card first."],
      ["Real prices, bigger", "Every card shows its raw TCGplayer price, and your binder adds it up."],
    ],
  },
  {
    id: "2026-10-15-swsh",
    icon: "💎",
    date: "October 2026",
    title: "Sword & Shield cards, with real prices",
    items: [
      ["Five new sets", "Evolving Skies, Brilliant Stars, Lost Origin, Silver Tempest and Crown Zenith."],
      ["New rarities", "Trainer and Galarian Gallery cards, and Radiant Rares."],
      ["What it's worth in real life", "Each card shows its TCGplayer price, and your binder adds up your collection."],
    ],
  },
  {
    id: "2026-10-15-gender",
    icon: "🚻",
    date: "October 2026",
    title: "Male and female",
    items: [
      ["Every Pokémon has a gender", "Look for ♂ or ♀ on the nameplate and in the Box."],
      ["Female looks", "38 species look different as females, from Gen 4 on. Catch her for her own sprite."],
      ["In your Pokédex", "Her look joins the Forms tab, and a new achievement counts them."],
    ],
  },
  {
    id: "2026-10-14-quiz",
    icon: "🔍",
    date: "October 2026",
    title: "Who's that Pokémon?",
    items: [
      ["A daily silhouette", "A new one every day, on the map. Pick its name from four."],
      ["Guess right", "Earn 3 Rare Candy, and the Pokémon is added to your Pokédex as seen."],
    ],
  },
  {
    id: "2026-10-14-combo",
    icon: "🔗",
    date: "October 2026",
    title: "Catch Combo",
    items: [
      ["Catch Combo", "Catch the same Pokémon again and again. At 10, 20 and 30 in a row its rare forms get likelier."],
      ["Keep the chain", "Catch others as you like. If the chained one flees or you run, the chain breaks."],
      ["A tidier screen", "The map's buttons are smaller and grouped by corner, so the map stays clear."],
    ],
  },
  {
    id: "2026-10-13-my-binders",
    icon: "📖",
    date: "October 2026",
    title: "My Binders",
    items: [
      ["Your own binders", "Cards → Binder → My binders: fill a binder with cards from any set."],
      ["Real binder pages", "Nine cards a page, with two pages side by side on a big screen."],
      ["From any card", "Open a card and choose Add to a binder."],
    ],
  },
  {
    id: "2026-10-13-rare-spares",
    icon: "🍬",
    date: "October 2026",
    title: "Rare form duplicates",
    items: [
      ["Convert spare rare forms", "A rare form row with extras can turn them into Rare Candy."],
      ["Your best stays", "The highest level one, partners and League team members are always kept."],
    ],
  },
  {
    id: "2026-10-13-binder",
    icon: "📒",
    date: "October 2026",
    title: "Easier binder and dust",
    items: [
      ["Find a set fast", "One set picker, grouped by series, with your progress on every set."],
      ["Clearer card view", "Each printing says how many you hold and how many are spare."],
      ["Dust in bulk", "Dust every spare printing up to Double rare at once, from the Dust tab."],
    ],
  },
  {
    id: "2026-10-13-scarlet-violet",
    icon: "🃏",
    date: "October 2026",
    title: "Nine more card sets",
    items: [
      ["The rest of Scarlet & Violet", "Paldea Evolved, Obsidian Flames, Stellar Crown and four more."],
      ["Two special sets", "Paldean Fates, with its shiny vault, and Shrouded Fable, sold in bundles."],
      ["Real pull rates", "Every new set opens at its real-life odds, from Lv 15 to Lv 70."],
    ],
  },
  {
    id: "2026-10-13-partners-star",
    icon: "🤝",
    date: "October 2026",
    title: "Partners are earned",
    items: [
      ["Star it to walk", "A Pokémon joins your walking party once its species' research is finished and starred."],
      ["Nobody leaves", "Partners already walking with you stay, even ones not starred yet."],
      ["Your first is free", "Until you star a species, any one Pokémon can walk with you."],
      ["Mastery bonds faster", "A mastered species (Lv 10) earns friendship twice as fast, marked with a star."],
    ],
  },
  {
    id: "2026-10-12-research",
    icon: "🔬",
    date: "October 2026",
    title: "Research, card dust and battle sprites",
    items: [
      ["Any catch counts", "Research's five catches now count rare forms and alphas too."],
      ["Legendaries: catch two", "Two catches replace winning a League battle with one."],
      ["Craft any printing", "Dust's Missing list shows the holo and reverse holo of cards you hold."],
      ["Every Pokémon from behind", "Arceus's types, Unown, Silvally and every other form now have back sprites in battle."],
    ],
  },
  {
    id: "2026-10-10-partners",
    icon: "🐾",
    date: "October 2026",
    title: "Every partner helps, and smoother play",
    items: [
      ["Every Pokémon has a perk", "One whose ability does nothing out here forages: berries or Poké Balls, by its type."],
      ["No more type pulls", "Static and the like now forage too - maps already decide which types live there."],
      ["Where you are in a gym", "A strip under the opponent's name counts the battles to the leader."],
      ["Packs you win are shown", "A badge's or a Champion's card packs now appear on the victory card."],
      ["Base Set's Holo rares", "Packs only now, like every set's chase cards."],
      ["Smoother encounters", "Panels you opened earlier no longer slow down every encounter."],
    ],
  },
  {
    id: "2026-10-10-achievements",
    icon: "🏆",
    date: "October 2026",
    title: "Achievements",
    items: [
      ["A page of its own", "You › Achievements: catching, rare forms, research, battles, cards, trading and your trainer."],
      ["Already counted", "Everything your save has done is there now. Claim each step for balls, money and card packs."],
      ["Badges on your card", "Every gym badge you have won now shows on your trainer card."],
    ],
  },
  {
    id: "2026-10-08-cadence",
    icon: "\u{1F49A}",
    date: "October 2026",
    title: "A new rare form: Cadence",
    items: [
      ["It breathes", "The animation Black and White themselves played. It arrives still, like any sprite, and then wakes."],
      ["Rarer than Showdown", "1 in 350, and it has its own Cadence Honey on the shelf."],
      ["Not every species", "868 of them have one; the rest can never wear it, the way Origin works."],
    ],
  },
  {
    id: "2026-10-07-packs",
    icon: "🃏",
    date: "October 2026",
    title: "Five new packs",
    items: [
      ["New sets", "Journey Together, Destined Rivals, Black Bolt, White Flare and Base Set 1st Edition."],
      ["Real pull rates", "Each opens at its real odds: a holo in one Base Set pack in three, a Black White Rare about 1 in 400."],
      ["Open as you level", "They join the Card Shop from Lv 75 to Lv 90."],
    ],
  },
  {
    id: "2026-10-07-inside",
    icon: "🏠",
    date: "October 2026",
    title: "Step inside",
    items: [
      ["Houses and ruins open", "Walk into the houses, the Desert Ruins, Mirage Tower and the Ancient Tomb."],
      ["Quiet indoors", "Nothing jumps out inside a room."],
      ["Chase cards first", "A set's chase cards now lead its What is inside panel."],
      ["Power Plant fixed", "Its front door no longer drops you on Mt Moon's ladder."],
    ],
  },
  {
    id: "2026-10-07-road",
    icon: "⚔️",
    date: "October 2026",
    title: "Trainers on the road",
    items: [
      ["Road trainers", "Battles › Trainers: four on every map, new each day, from Rookie to Lv 100 Veteran."],
      ["Fight for money", "Each pays once a day. Their teams come from the map they stand on."],
      ["Count one form", "Filter the Dex by a rare form to track it: Gold 12 / 1,415, by region too."],
    ],
  },
  {
    id: "2026-10-07-sets",
    icon: "🃏",
    date: "October 2026",
    title: "Five new card sets",
    items: [
      ["New sets", "Perfect Order, Chaos Rising, Pitch Black, Surging Sparks and 30th Celebration."],
      ["30th Celebration", "A Pikachu in every pack, and Futuristic Rare Mew ex and Mewtwo ex to chase."],
      ["The Card Shop", "Pick 1, 5, 10 packs or a box, add to cart and check out. Open them in My Packs."],
      ["Dust buys packs", "400 dust buys a pack. Crafting stops at Double rares; the rest is packs only."],
    ],
  },
  {
    id: "2026-10-07-checkin",
    icon: "🔥",
    date: "October 2026",
    title: "Daily check-in",
    items: [
      ["Check in every day", "One tap a day pays a reward and grows your streak. Miss a day and it starts over."],
      ["The weekly roulette", "Every 7th day spins the roulette: 3 card packs or a Gold Pokémon."],
      ["Streak milestones", "Days 7, 30, 100 and 365 get a celebration of their own."],
    ],
  },
  {
    id: "2026-10-07-partners",
    icon: "🐾",
    date: "October 2026",
    title: "Partners on the road",
    items: [
      ["Abilities in the field", "Your walking Pokémon lends its ability: Pickup finds items, Static draws Electric types."],
      ["Friendship", "Walk together to fill five hearts; a good friend finds things on the way."],
      ["A party of three", "Tap + on the map to build your walking party; switch with a tap or Q."],
      ["Dex Master badges", "Finished regions now show as medals on your card."],
    ],
  },
  {
    id: "2026-10-06-cosmetics",
    icon: "👟",
    date: "October 2026",
    title: "Walk together, dress up",
    items: [
      ["Pokémon follow you", "Add up to three from the Box to your walking party; tap one on the map or press Q to switch."],
      ["The Wardrobe", "49 trainer skins on You › Wardrobe, from Youngster to Steven."],
      ["One look on the bike", "Rails are ridden in your walk or run, so every skin fits everywhere."],
    ],
  },
  {
    id: "2026-10-06-board",
    icon: "🌍",
    date: "October 2026",
    title: "A global Trade Board",
    items: [
      ["The board is open to everyone", "Post and complete listings with any trainer, not just friends."],
      ["Friends on your card", "Requests, friends and your code now live on You › Your trainer card."],
      ["Filters that show what you asked", "Filter the Dex by a tier and every tile wears it; the Box can filter Alphas."],
    ],
  },
  {
    id: "2026-10-06-realrates",
    icon: "🎴",
    date: "October 2026",
    title: "Real-life pull rates",
    items: [
      ["Packs pull like the real thing", "Every set now opens at its real English booster odds."],
      ["A safety net, not a schedule", "Each set's guarantee comes far past its usual odds - the Packs tab shows how far."],
      ["God Packs stay", "Still 1 in 500, as a treat."],
    ],
  },
  {
    id: "2026-10-04-economy",
    icon: "💰",
    date: "October 2026",
    title: "Money and fixes",
    items: [
      ["Research pays less", "Each research level now pays half what it did."],
      ["New species bonus", "The bonus for a new Pokédex entry now tops out at ¥500."],
      ["Packs cost more", "¥4,000 a pack; boxes and bundles keep their discount."],
      ["Steadier encounters on phones", "The screen no longer jumps when a wild Pokémon appears."],
      ["Fixes", "Buy dialogs stay on top in battle, and Rotom's lists scroll properly."],
    ],
  },
  {
    id: "2026-10-04-fixes",
    icon: "🔧",
    date: "October 2026",
    title: "Fixes",
    items: [
      ["Your trainer card opens", "It was opening behind the You page."],
      ["Unown stays home", "Unown now appear only in Tanoby Ruins."],
      ["Cleaner water on phones", "The pad's A asks Surf or fish - the extra buttons are gone."],
      ["Card reveals fit the screen", "Rare-card celebrations no longer scroll on a phone."],
      ["Walking pays less", "Steps now pay half the cash they did."],
    ],
  },
  {
    id: "2026-10-03-tradecounts",
    icon: "🤝",
    date: "October 2026",
    title: "Trades count for your Pokédex",
    items: [
      ["Traded Pokémon count", "A trade or a gift now counts for every Pokédex reward, as in the games."],
      ["Paid on your next visit", "Medals and milestones your trades already finished pay out now."],
    ],
  },
  {
    id: "2026-10-03-rates",
    icon: "🎴",
    date: "October 2026",
    title: "Rarer pulls",
    items: [
      ["Hits are rarer", "Every rarity is a little harder to pull, so a full set means more."],
      ["Longer guarantees", "Pity still promises each chase card - it just waits a little longer."],
    ],
  },
  {
    id: "2026-10-03-sets5",
    icon: "✨",
    date: "October 2026",
    title: "151 and Prismatic Evolutions",
    items: [
      ["Two new sets", "151 opens at Lv 50 and Prismatic Evolutions at Lv 60, each with a bundle."],
      ["Hyper rares and ACE SPECs", "The gold Hyper rares are the chase in both; Prismatic adds ACE SPECs."],
      ["Items stack", "Use a Honey, Repel or Flute while one runs and its steps add on."],
      ["Pokédex Charm 2x", "A finished generation's rare forms are now twice as likely."],
    ],
  },
  {
    id: "2026-10-03-dexclaim",
    icon: "🎰",
    date: "October 2026",
    title: "Claim your Pokédex rewards",
    items: [
      ["Fixed: Johto paid nothing", "Any Unown letter now counts - a finished Johto is ready to claim."],
      ["Claim on the map", "A finished generation shows a reward button; press it to claim."],
      ["Roll for a box", "The free box is a random set now, on a spinning reel."],
    ],
  },
  {
    id: "2026-10-03-team",
    icon: "🛡️",
    date: "October 2026",
    title: "Your own team, no level caps",
    items: [
      ["No level caps", "Bring any Pokémon, at any level, to any League battle."],
      ["Your team", "Build it on the League's Team tab - every battle starts from it."],
      ["Drag to reorder", "Drag your team into order; the first one leads."],
    ],
  },
  {
    id: "2026-10-03-dexmaster",
    icon: "🏆",
    date: "October 2026",
    title: "Dex Masters and card titles",
    items: [
      ["Finish a generation's Pokédex", "¥20,000, a Master Ball, a title and a free box of any set."],
      ["The Pokédex Charm", "That generation's rare forms and variants turn up 1.5x as often."],
      ["Titles", "Complete a set, or every printing of one, and wear the title on your card."],
      ["Show your cards", "Pin up to six cards to your trainer card."],
      ["Binder covers", "Each set's binder has its cover, gold when it is done."],
    ],
  },
  {
    id: "2026-10-02-cards3",
    icon: "📦",
    date: "October 2026",
    title: "Two more sets, boxes and bundles",
    items: [
      ["Phantasmal Flames and Ascended Heroes", "Open at Lv 25 and Lv 40, in their real wrappers."],
      ["Boxes and bundles", "36 packs for ¥96,000, or Ascended Heroes' 6-pack bundle - and Open all at once."],
      ["Champions and streaks", "A region's Champion gives a box; every 7th day of a daily streak, a pack."],
      ["The last card", "Every pack now ends on a reveal."],
      ["Fast and Open 10", "Fast turns the commons for you; Open 10 and Open all reveal just the hits."],
      ["Types in battle", "Every Pokémon's types now show beside its health."],
    ],
  },
  {
    id: "2026-10-02-cards",
    icon: "🃏",
    date: "October 2026",
    title: "Cards: the fifth tab",
    items: [
      ["Mega Evolution packs", "188 real cards. ¥3,200 a pack, and about every other pack holds a hit."],
      ["Every hit is guaranteed", "Meters show when a Double rare, a Special illustration rare and a Mega Hyper Rare must come."],
      ["God Packs", "1 pack in 300 is all foils and Illustration rares."],
      ["Badges pay packs", "Every first gym badge gives a pack, and its cards carry the badge's stamp."],
      ["Dust and craft", "Spares become Card Dust, and dust crafts any card you are missing."],
      ["Card Dex and Pulls wall", "Find any card, tilt it to see its foil, and keep your best pulls on show."],
    ],
  },
  {
    id: "2026-10-02-perks",
    icon: "💫",
    date: "October 2026",
    title: "Rare forms fight like it",
    items: [
      ["Perks", "Each rare form gets a free League perk: Gold is armoured, Chaotic lands more crits."],
      ["Alpha", "An alpha is bigger and hits harder, on top of its form's perk."],
      ["Smoother battles", "Battles open and play faster on phones, even with a full Box."],
      ["Square Dex", "Dex tiles are square again."],
      ["Star from Events", "Finished research waits in Discovery with a Star button."],
      ["Meteor Falls", "Its log bridge no longer strands a surfer under it."],
      ["One water key", "C or A at the water asks: surf or fish?"],
      ["Rosette", "The 4-form badge now says Rosette, not Complete - it never needed every form."],
    ],
  },
  {
    id: "2026-10-02-maps",
    icon: "🧊",
    date: "October 2026",
    title: "Icefall Cave, and one floor at a time",
    items: [
      ["Icefall Cave", "FireRed's frozen cave takes Shoal Cave's place at Lv 35: a pool, a waterfall, ice."],
      ["Tanoby Ruins", "Now a single chamber - Unown's alone, no sea to cross."],
      ["One floor at a time", "Caves with many floors show only the one you are on, and so does the minimap."],
      ["A full team", "Bring six Pokémon to any League battle, leaders and Champions included."],
    ],
  },
  {
    id: "2026-10-01-rotom",
    icon: "📱",
    date: "October 2026",
    title: "A new look: Catch, Trade, Battles",
    items: [
      ["Three tabs", "Catch, Trade and Battles sit side by side, with You beside them. The menu is gone."],
      ["Rotom", "Dex, Box, Shop, Map and Events live in one panel. On a phone, the ROTOM key opens it."],
      ["You", "Your card, stat points, saves, guides and settings, all in one place."],
      ["Night first", "A darker, calmer screen. Day mode is in You › Appearance."],
    ],
  },
  {
    id: "2026-10-01-unown",
    icon: "🔤",
    date: "October 2026",
    title: "Unown's ruins and 95 new forms",
    items: [
      ["Tanoby Ruins", "FireRed's island ruins open at Lv 40. Only Unown live there, in all 28 letters."],
      ["New forms", "Furfrou trims, Flabébé colours, Silvally types, seasons, Minior cores and more."],
      ["How you get them", "Each meeting picks a look at random, and evolving keeps it: Blue Flabébé becomes Blue Floette."],
    ],
  },
  {
    id: "2026-10-01-cap",
    icon: "⭐",
    date: "October 2026",
    title: "Level 100 and two new stats",
    items: [
      ["Level 100", "The trainer cap goes from 75 to 100: 25 more stat points to spend."],
      ["Lustre", "A new stat: shinies, holos and every rare form turn up more often."],
      ["Coach", "A new stat: duplicates convert into more Rare Candy for your League team."],
      ["Fairer late game", "Once every region has arrived, none of them takes over a map."],
    ],
  },
  {
    id: "2026-10-16",
    icon: "🗺️",
    date: "October 2026",
    title: "Three new maps",
    items: [
      ["Rainwood Crossing", "Hoenn's rainy Route 120 opens at Lv 25: long grass, ponds and bridges, and a home for Dark types."],
      ["Meteor Falls", "The cave of waterfalls opens at Lv 30, all five rooms and Steven's Cave. Dragons live here now."],
      ["Shoal Cave", "The tidal cave at low tide opens at Lv 35, down to its frozen ice room. (Icefall Cave since.)"],
    ],
  },
  {
    id: "2026-10-15",
    icon: "⚡",
    date: "October 2026",
    title: "Smoother walking",
    items: [
      ["No more stutter", "Walking on every map is smooth again - the map is drawn once, not every step."],
      ["Loads sooner", "The map's art starts downloading with the game, so it appears faster."],
      ["Clean evolutions", "Glitched Pokémon evolve smoothly again."],
    ],
  },
  {
    id: "2026-10-14",
    icon: "🧠",
    date: "October 2026",
    title: "Smarter team suggestions",
    items: [
      ["Pick a style", "Balanced, All-out attack, Wall of defense - or a team that counters theirs."],
      ["Famous lineups", "Ash's team from any series, Gary, Red or any Champion, built from your Box."],
    ],
  },
  {
    id: "2026-10-13b",
    icon: "💪",
    date: "October 2026",
    title: "Train for ranked",
    items: [
      ["Lv 100 only", "Ranked teams take Lv 100 Pokémon - raising them is part of the climb."],
      ["Train tab", "Buy Rare Candy, level up and teach moves, all on the League page."],
      ["Next battle", "Win in a gym and the next trainer is one tap away."],
      ["Your profile", "Tap your name up top for your trainer card and Pokédex rank."],
      ["Item rings", "Honey, Repels and the White Flute count down as rings."],
    ],
  },
  {
    id: "2026-10-13",
    icon: "🏜️",
    date: "October 2026",
    title: "The Mirage Desert",
    items: [
      ["A new map", "Hoenn's Route 111 opens at Lv 20: sandstorm, Mirage Tower and the Desert Ruins."],
      ["Who lives there", "Sandshrew, Trapinch, Baltoy, Cacnea, Lileep, Anorith and desert Ground types."],
      ["Arceus in every type", "Each of its forms lives on the maps sharing its type."],
      ["Stronger White Flute", "Rarer Pokémon and legendaries about twice as often, for ¥1,800."],
      ["Easier legendaries", "Psychic legendaries live in the Mansion too; none rarer than 1 in 3,333."],
    ],
  },
  {
    id: "2026-10-12",
    icon: "🔥",
    date: "October 2026",
    title: "Hard mode",
    items: [
      ["Lv 100 rematches", "Clear a region to face its leaders, Elite Four and Champion again - brutal."],
      ["Worth it", "A Shiny signature Pokémon per first win, plus a Master Ball and Region Charm per region."],
      ["Entry fees", "Each try costs a fee, handed back when you win."],
      ["League shop", "Hyper and Max Potions, Full Restores, Max Revives and X items."],
      ["Move Tutor", "Teach any move its evolution line learns by its level."],
      ["Kanto's moves", "Kanto Pokémon know their modern moves now."],
    ],
  },
  {
    id: "2026-10-11",
    icon: "🏟️",
    date: "October 2026",
    title: "Walk the gym",
    items: [
      ["Trainers first", "Beat a gym's trainers in order before its leader will battle you."],
      ["A gym is a path", "Tap any step of the path to see that trainer's team."],
      ["Go, Poké Ball!", "Every send-out is thrown in a ball, and balls show who's still standing."],
      ["Cleaner results", "The victory screen is one tidy line."],
    ],
  },
  {
    id: "2026-10-10",
    icon: "✨",
    date: "October 2026",
    title: "Every move, animated",
    items: [
      ["Real animations", "760 moves play their own Game Boy Advance animation."],
      ["The hit lands", "The health bar drops when the attack connects."],
      ["Your pace", "Tap to skip, or switch animations to Quick or Off."],
    ],
  },
  {
    id: "2026-10-09",
    icon: "🏅",
    date: "October 2026",
    title: "Smoother, lighter, sharper",
    items: [
      ["Rank badges", "Every battle and Pokédex rank has its own badge."],
      ["Runs cooler", "Standing still, a phone does a fifth of the work it did."],
      ["Loads faster", "Fonts ship with the game, and it works offline."],
      ["Names", "Iron Bundle, Ho-Oh, Type: Null and more are spelled right."],
    ],
  },
  {
    id: "2026-10-08",
    icon: "🏆",
    date: "October 2026",
    title: "The ranked ladder",
    items: [
      ["Ranks", "Climb from Challenger to Sovereign; your first 5 battles place you."],
      ["Pokédex ranks", "From Field Intern to Pokédex Master, on your Dex tab and card."],
      ["Rank up!", "A new rank plays its own ceremony."],
      ["Monthly seasons", "Ratings soften each month; your best rank stays as a badge."],
      ["Always a battle", "No trainer near your rating? You'll meet an Elite Four member."],
      ["Standings", "The top 100, your friends and your defense log."],
      ["Water for all", "Surfing and fishing meet every generation now."],
    ],
  },
  {
    id: "2026-10-07",
    icon: "⚔️",
    date: "October 2026",
    title: "Ranked battles, preview",
    items: [
      ["Find a battle", "Battle another trainer's defense team, blind."],
      ["Fair play", "The server referees every turn; 60 seconds a turn."],
      ["Resume", "Close the page mid-battle and pick it up later."],
    ],
  },
  {
    id: "2026-10-06",
    icon: "🛡️",
    date: "October 2026",
    title: "Defense teams and badges",
    items: [
      ["Defense teams", "Set up to three teams for challengers to meet."],
      ["Practice", "Battle a friend's defense team - nothing is saved."],
      ["Badges on your card", "Your trainer card shows your League badges."],
    ],
  },
  {
    id: "2026-10-05",
    icon: "🏆",
    date: "October 2026",
    title: "The Pokémon League",
    items: [
      ["Battles are here", "Every region's gyms, Elite Four and Champion, from the menu."],
      ["Level caps", "Each battle has a highest level; raise your team with Rare Candy."],
      ["Prizes", "First wins pay a prize and a badge; rematches pay as you walk."],
      ["Nothing to lose", "Losing costs nothing - try again any time."],
    ],
  },
  {
    id: "2026-10-04",
    icon: "🌊",
    date: "October 2026",
    title: "Seaside Road",
    items: [
      ["A new map", "Route 110, with the Cycling Road raised over the sea."],
      ["Wider view", "Wide screens show more of the world."],
      ["Doors wait", "Doors take you through only when you walk into them."],
    ],
  },
  {
    id: "2026-10-03",
    icon: "🌟",
    date: "October 2026",
    title: "Four new rare forms",
    items: [
      ["Gold, Shadow, Chaotic, Projection", "Four new looks - Gold is the rarest in the game."],
      ["Same odds overall", "About one Pokémon in 18 still wears a rare form."],
    ],
  },
  {
    id: "2026-10-02",
    icon: "🤝",
    date: "October 2026",
    title: "Trading, bigger",
    items: [
      ["Explore a friend", "Browse their Pokédex and ask for any spare."],
      ["Several for one", "Trade up to six a side, and counter offers."],
      ["Find anything", "Search any species to see who has a spare."],
    ],
  },
  {
    id: "2026-10-01",
    icon: "📄",
    date: "October 2026",
    title: "Trade Center page",
    items: [
      ["Its own page", "One scroll, and your phone's Back returns to the game."],
      ["Solid ground", "Raised ground in Frost Hollow and the Safari Zone is reached by its steps."],
    ],
  },
  {
    id: "2026-09-30",
    icon: "🔄",
    date: "September 2026",
    title: "Trading",
    items: [
      ["Trade Center", "Find trainers, add friends and show off six Pokémon."],
      ["Offers, Board and Surprise", "Trade by offer, by listing, or blind with a friend."],
      ["Fair play", "You always keep the last of each species."],
    ],
  },
  {
    id: "2026-09-29",
    icon: "🌙",
    date: "September 2026",
    title: "Night mode",
    items: [
      ["Night mode", "Auto, on or off, from the menu."],
    ],
  },
  {
    id: "2026-09-28",
    icon: "💥",
    date: "September 2026",
    title: "Alphas, rifts and a closer look",
    items: [
      ["Alphas arrive loudly", "A shockwave when one appears."],
      ["Preview", "Tap a Pokémon in the Box for its art and stats."],
    ],
  },
  {
    id: "2026-09-27",
    icon: "⭐",
    date: "September 2026",
    title: "Research stars",
    items: [
      ["Finish research", "Complete every task, then star a species for rarer finds."],
      ["Ember Caldera", "Rebuilt as Hoenn's Magma Hideout, lava and all."],
    ],
  },
  {
    id: "2026-09-26",
    icon: "🌧️",
    date: "September 2026",
    title: "Monsoon Trail",
    items: [
      ["A new map", "Hoenn's Route 119: waterfalls, bridges and Feebas."],
      ["Acro Bike", "Ride the white rails from Lv 10."],
    ],
  },
  {
    id: "2026-09-25",
    icon: "🌍",
    date: "September 2026",
    title: "The world wakes up",
    items: [
      ["Mass outbreaks", "One map a day, overrun by one species."],
      ["Rifts", "Stay on a map long enough and it tears open."],
      ["Alphas", "Rare, huge and worth Rare Candy."],
      ["Events page", "Everything happening today, in one place."],
    ],
  },
];
export const NEWS_ID = NEWS[0].id;
const KEY = "dexora-news-seen";

export const newsUnread = () => {
  try { return localStorage.getItem(KEY) !== NEWS_ID; } catch { return false; }
};
const markRead = () => {
  try { localStorage.setItem(KEY, NEWS_ID); } catch { /* nothing to remember with */ }
};

export default function News({ onClose, onEvents }) {
  useModalLock();
  const [open, setOpen] = useState(() => new Set(NEWS.slice(0, 2).map((n) => n.id)));
  const toggle = (id) => setOpen((o) => { const next = new Set(o); if (next.has(id)) next.delete(id); else next.add(id); return next; });
  useEffect(() => {
    markRead();
    const onKey = (e) => { if (e.key === "Escape") { e.preventDefault(); onClose(); } };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div className="sheet" {...useDismiss(onClose)}>
      <div
        className="helpcard"
        role="dialog"
        aria-modal="true"
        aria-label="What's new"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="set-top">
          <h3>What&rsquo;s new</h3>
          <span className="set-mail">Updates to the game</span>
          <button className="set-x" onClick={onClose} aria-label="Close">✕</button>
        </div>
        <div className="hp-body">
          {NEWS.map((n) => {
            const on = open.has(n.id);
            return (
              <section key={n.id} className={`nw-entry${on ? " open" : ""}`}>
                <button type="button" className="nw-head" aria-expanded={on} onClick={() => toggle(n.id)}>
                  <span className="nw-icon" aria-hidden="true">{n.icon}</span>
                  <span className="nw-title"><b>{n.title}</b><i>{n.date}</i></span>
                  <span className="nw-chev" aria-hidden="true">{on ? "▴" : "▾"}</span>
                </button>
                {on && (
                  <ul className="nw-items">
                    {n.items.map(([head, text]) => <li key={head}><b>{head}</b> {text}</li>)}
                  </ul>
                )}
              </section>
            );
          })}
          <button type="button" className="ev-go" onClick={onEvents}>See today&rsquo;s events</button>
        </div>
      </div>
    </div>
  );
}
