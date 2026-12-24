# Animon Arena
Anime-inspired turn-based battle game.

## v36 changes (Gaara)

- New character **Gaara** (Earth/Wind). Abilities: One-Tail Chakra (default), Absolute Defense, Desert Graveyard. Moves: Sand Coffin, Sand Tsunami, Sand Burial, Sandstorm of Grain.
- Picture: images.json keys gaara and gaara_shukaku, or img/gaara.png and img/gaara_shukaku.png.
- A trapped character can no longer leave through Tactical Retreat.

## v35 changes (bug fixes)

- **Burn, Bleed, Seal:** 1/16 max HP **once** per turn, at the end of the turn. The extra damage after attack moves (v14 rule) is removed. Older notes below that mention it are outdated.
- **Nakama Bond:** a shared heal no longer triggers another share (one heal could heal the same ally twice).
- **Switch + Tactical Retreat:** if the retreat already brought in the chosen character, it is not sent out (and its entry ability not triggered) a second time.

## v34 changes

- Goku: Ultra Instinct replaces Rage Awakening (foe misses or uses a status move: x2 damage).
- Naruto: Nine-Tails Chakra replaces Chaos Heart (below 50% HP: SPE and SPA x1.5).
- Megumin, Saitama, Gojo reworked (see the in-game move and ability texts).
- Form pictures: images.json keys goku_ultra and naruto_kurama, or img/goku_ultra.png and img/naruto_kurama.png.

## v33 changes (Gray Devil moves, Anti-Magic)

- **Gray, Devil Form moves:** Glittering Ice power 110 (was 120). Ice Devil's Zeroth Destruction Bow is now an **Ice** move, power 80, and **always inflicts Freeze** (`frz100`; change the number for a lower chance). Ice Devil's Zeroth Destruction Fist is a Martial move, power 25, **hits 2 to 5 times** (special, so it uses his SPA). Ice Devil's Laughter power 80 (was 90), still Fear.
- **Asta:** abilities Iron Body (default), Brute Impact and the new **Anti-Magic** (replaces Oni Blood on him). **Anti-Magic:** every special attack against the owner deals 0 damage and its side effects (freeze, stat drops...) do nothing; the log says "Anti-Magic nullifies...". Status moves and damage over time (burn, poison, bleed, trap, Death Mark) still work, and physical attacks hit normally. Code: `use()` in `engine.js`, right before the damage part. The move buttons show a red x0 badge against an Anti-Magic foe, and the bot and `sim.js` no longer pick special attacks against it.
- Simulator (random 5v5, 12 000 matches each): Asta about 54% with Iron Body, about 62% with Anti-Magic.
- Tests: `test-forms.js` now has 79 checks (new Gray numbers, freeze, 2 to 5 hits, and Anti-Magic: special, physical, side effects, multi-hit, status moves, burn and poison damage).

## v29 changes (balance pass)

- Base stat totals: Gray and Lucy 565, Natsu and Erza 575, Goku and Saitama 615, Kizaru 610, Koro-sensei 630 (was 660), Frieza 570, Vegeta 585, Broly 575.
- The five Titan characters have about 10% higher base stats.
- Lucy power: Urano Metria 95, Star Dress 70, Aqua Metria 75, Lion Brilliance 70 (the +10% Celestial Stack rule is unchanged).
- Koro-sensei and Kizaru attacks are stronger (Mach 20 Dash 60, Mach 20 Burst Shot 115, Laser Barrage 95, Light Speed Kick 100).
- Small buff (+6 HP, +6 main attack) for Subaru, Thorfinn, King, Inuyasha, Spike, Chopper, Endeavor, Power, Yato, Emilia.
- Fixed the Female Titan description. Older numbers below are outdated.

## v28 changes (Gray moves, Fairy Tail stats)

- Gray basic: Ice-Make: Cold Excalibur, Ice-Make: Floor (SPE -1), Ice-Make: Knuckle, Ice-Make: Wall (heal 10%, DEF +2).
- Gray Devil Form (first not very effective hit): Glittering Ice, Zeroth Destruction Bow, Zeroth Destruction Fist, Ice Devil's Laughter (Fear). Fresh PP, SPA x2.5.
- Gray, Lucy, Natsu and Erza have a base stat total of 600. Older notes below about Gray are outdated.

## v27 changes (Gray reworked, Lucy Heartfilia)

- **Gray Fullbuster** (Fairy Tail), now **Ice/Demon**, HP/ATK/DEF/SPA/SPD/SPE 97/85/92/125/95/102. Abilities: **Ice Devil Slayer Magic** (default), Holy Vessel, Guardian Oath. Four attacks of four types: Ice-Make Lance (Ice, special), **Demon Slayer Magic** (Demon, special, power 105), **Shadow Ice** (Shadow, special, power 95), **Destruction Fist** (Martial, physical, power 90).
  - **Ice Devil Slayer Magic**: the first time one of his attacks deals **not very effective** damage (x0.5 or x0.25) he enters **Devil Form**: SPA goes to the maximum (x2.5, the same as +3 stages) until the battle ends. The portrait changes, healing or switching does not undo it, and a stage on SPA no longer counts. Fixed-damage moves have no effectiveness, so they never trigger it. The form is checked right after the damage is dealt (`use()` in `engine.js`, stat in `stat()`), the table is `DEVILS` in `data.js`.
  - Portrait: `images.json` key `gray_devil` (empty = the game draws its own Devil Form portrait, see `devilArt()` in `titan-art.js`).
  - The old Gray moves Ice Shell Armor, Ice-Make Sabre and Ice-Make Floor were removed (nobody else used them).
- **Lucy Heartfilia** (Fairy Tail), **Spirit/Divine**, 75/45/65/100/90/90. Abilities: **Celestial Queen** (default), Nakama Bond, Guardian Oath. Four special attacks: **Urano Metria** (Cosmic, power 120, accuracy 85, 6 PP), **Star Dress** (Spirit, power 90, 30% chance to lower the foe's SPD), **Aqua Metria** (Water, power 100), **Lion Brilliance** (Light, power 95). There is no Fairy type in this game, so Star Dress is Spirit (it gets STAB). All four types are Light Domain types.
  - **Celestial Queen**: every attack she uses gives her a **Celestial Stack**, and each stack adds **+10% damage**. The attack that gives the stack already counts (first attack +10%, second +20%...). Status moves give nothing, an attack that does not happen (asleep, frozen, paralysed, flinched) gives nothing. Stacks stop at **10** and are removed when she switches out (the cap and the reset are the only things added to the rule as asked, so a long stall cannot make her unbeatable).
  - Both Fairy Tail characters are under the hidden Fairy Tail tag (search `fairy tail`, `ft`, `lucy`, `gray`).
- **Statuses sheet** has two new cards: Devil Form and Celestial Stack. The battle chips show "Devil Form" and "Celestial Stack x3 (+30%)".
- **Balance** (`npm run sim`, 60 000 random 5v5 matches; the bot rarely hits a resisted target on purpose, so Gray's form is almost never switched on in the simulator): Lucy about 57%, Gray about 56%, the 15th best character (top 10%) is at about 55%. A player who deliberately uses a resisted move first (measured with a small script) takes Gray to about 63%, and with the form on from the start he is at about 79%.
- **Tests:** new `npm run test:forms` (57 checks: the data of both characters, Devil Form trigger and what does not trigger it, x2.5 SPA, surviving a switch, stage on SPA ignored; Celestial Queen +10% steps, cap, reset, status moves; and the five Titan forms, which had no test before). Also part of `npm test`. Data: 154 characters, 622 moves.
- **sim-report.json** was out of date (146 characters) and was regenerated.
- After adding a character: run `npm run images` on your computer and commit `images.json` and `img/` (Lucy has an empty entry).

## v24 changes (Ko-fi button, red/blue title, saved pictures)

- **Ko-fi support button** (https://ko-fi.com/pandjonii): a coral button in the header, top right (full text "Support on Ko-fi" on a laptop, "Support" on a tablet, only the cup icon on a phone) and The header button is hidden during a fight. (The "Enjoying Animon?" card from the first draft was removed in v24: one button is enough.) Links open in a new tab (`rel="noopener noreferrer"`). To change the link, search for `ko-fi.com` in `index.html` (two places).
- **New title (v24)**: red-to-blue colours that flow slowly through the word, a soft metallic highlight and thin light outline, a fade-in when the page opens, and every 6 seconds a thin "slash" blade (red and blue glow) cuts across the word followed by a white glint, with two small sparkles popping as it leaves. Pure CSS, no images. Earlier draft: the red to blue gradient with a small light glint; the subtitle "Anime Battle Arena" is soft blue with a red line on the left and a blue one on the right that pulse slowly. Animations are switched off for people who have "reduce motion" turned on.
- **Pictures are saved, not looked up again.** `npm run images` (run it once on your own computer) now does two things: finds the address of every character that has none (3 at a time, about 2 minutes for all) and **downloads every picture into the folder `img/`**. Commit `images.json` **and** the `img/` folder to GitHub. After that:
  - the server serves the pictures itself from `/img/<id>.jpg?v=...` (the browser keeps them for a year),
  - the service worker keeps them on the player's device in a separate cache (`animon-pics-v1`) that survives new builds,
  - nothing is looked up after a deploy. On Render set `IMAGE_LOOKUP=off` so the server never starts a lookup.
  - Pictures that are not downloaded yet keep working through their old web address.
- `/img/` requests are not counted by the per-IP HTTP rate limit (the character list loads about 150 pictures at once).

## v22 changes (Loid Forger, new title)

- **New character: Loid Forger** (Spy x Family), Psychic/Weapon, HP/ATK/DEF/SPA/SPD/SPE 85/100/78/80/92/105. Abilities: **Master Spy** (default), Poker Face, Mastermind. Three status moves and one attack, so Master Spy is always paid for:
  - **Master Spy**: every status (non-damaging) move gets **+2 priority** (on top of its own). Switching (now priority 7) still goes first and Shield (+4 +2 = 6) is still ahead of a normal turn. Code: `movePrio()` in `engine.js`.
  - **Smoke Bomb** (Shadow, status, never misses, 10 PP, effect `smoke`): own Evasion +1 and the foe is confused. A shield or an existing status stops only the confusion; the Evasion boost still happens.
  - **Mind Games** (Psychic, status, 5 PP, effect `trickroom`): reverses Speed order for 5 turns, the same effect as Time Cage and Shadow Trap Field, so it shows the same clock animation and "Time Cage" tab on both sides. With Master Spy it goes off before a +1 priority attack.
  - **Mission Accomplished** (Neutral, status, 1 PP, effect `sacbld`): the foe is inflicted with Bleed and Loid loses all his HP. If Bleed cannot be inflicted (the foe already has a status, Holy Vessel, a shield) it **fails and Loid stays**.
  - **Concussion Shot** (Weapon, physical, power 100, accuracy 90, 5 PP, priority +1): the only damaging move, STAB for Loid.
- Picture added to `images.json`; Loid is under the hidden Spy x Family tag (search "spy x family", "loid").
- **New title look**: gold gradient with a dark edge and a soft glow instead of the red/white/blue gradient; small gold subtitle with side lines.
- Tests: `npm run test:spy` (new), `test-moves.js` knows the new effects `smoke` and `sacbld`. Data: 153 characters, 618 moves.

## v21 changes

- **Utsusemi and Vanishing Drive now have 3 PP** (were 10), so the priority flinch can be used only 3 times per battle.
- **Sort direction button** next to the sort menu: pick a stat (for example Speed) to see high to low, click the button to see low to high, click again to go back. A-Z flips to Z-A. Picking another sort resets the direction.
- **Stat filters in the search** (new `search.js`, tests in `npm run test:search`): `atk>100`, `spe<100`, `total>500` (also `bst`). Stats: `hp atk def spa spd spe total`. Operators: `> < >= <= =`. Filters can be combined with each other and with normal words (`shadow spe>=120`); every condition must hold. Nothing matching shows an empty list.

## What is new in v20 (10 more icons)
- **10 new icons** (each in 128 px and 48 px `-s`): `icons/move/` physical, special, status (move category, shown next to Physical / Special / Status in move buttons and the character details), `icons/log/` stat-stages, accuracy-evasion, last-events, `icons/status/` titan-form, flinch, `icons/ui/` install (Install app button) and lead (Lead badge, Make lead button).
- Used in: Statuses sheet cards (Stat stages, Accuracy and Evasion, Flinch, Titan Form), the Titan Form chip, the "ATK +1" stat chip, the "Last events" header and the Install button (`index.html` now accepts `{{icons/<folder>/<name>.png}}` placeholders for versioned icon URLs).
- **Still text/emoji:** ▼ for a lowered stat (there is only a rising-bars icon), ⚔ on the mobile Battle button, and the interface symbols ✕ ✔ ✖ ●.

## What is new in v19 (picture icons instead of emoji)
- **38 picture icons** replace the emoji for statuses, the battle log, the special effects and the fields. They live in `icons/status/` (15), `icons/log/` (14 log icons + 4 specials: Monster Point, Sea Instinct, King Engine, Recoil) and `icons/field/` (5). Every icon exists twice: `<name>.png` (128 x 128, used from 25 px up, e.g. the Statuses sheet) and `<name>-s.png` (48 x 48, used for the battle log, chips and zone tabs). Both are transparent and centred on a square canvas.
- **In the code.** `app.js` has `icon(key,px)` and the short forms `ic('burn')`, `icLog('damage')`, `icField('light-domain')`; they return an `<img>` with alt text, width/height and (in the Statuses sheet) `loading="lazy"`. `info.js` cards use keys such as `status/burn` in their `i:` field. A key that is not an icon (an emoji) is shown as text, so nothing breaks when an icon is missing.
- **Still emoji** at v19: Flinch, Stat stages, Accuracy and Evasion, Titan Form, Last events, Install app (all replaced in v20).
- **Cache.** `server.js` scans `icons/` at start and gives every file a content hash. The URL `/icons/<folder>/<name>.png?v=<hash>` is cached for a year (`immutable`); without `?v=` it is `no-cache`. The hashes are written into `app.js` (so it gets a new `?v=` too) and into the service-worker build id; `sw.js` precaches all 48 px icons and the 128 px icons of the Statuses sheet. A missing icon file is a 404.
- **Tests.** `npm run test:icons` (files, sizes, every icon key used in the code exists) and new checks in `test-server.js` (icons served, versioned URLs, 404, precache).
- The four sheets the icons were cut from (`images/`) were deleted; the icons are the only copy now.

## What is new in v17 (red/blue look, new icon, Bleed, Time Cage field)

- **New icon.** The old icons (including `favicon.png`, `apple-touch-icon.png` and `icon-maskable-512.png`) are gone. Three files remain: `icon.png`, `icon-512.png`, `icon-192.png`; the manifest, `index.html`, `server.js` and the tests were updated to match.
- **Red/blue design.** Accent colour is now red (selection, primary buttons, headings) with blue as the second colour (Random team, Statuses, info chips, notices). The Animon title is a red-to-blue gradient and the page glows red on the right and blue on the left, to match the icon. Light Domain stays golden and Dark Domain stays night blue on purpose. Warning (amber) badges are unchanged because amber means "warning".
- **Bleed** now costs 1/16 max HP for every attack move, physical **or** special (status moves are still free). Statuses sheet, engine comment, README table and `test-status.js` were updated.
- **Time Cage has its own look** (Hit's Time Cage and Shikamaru's Shadow Trap Field): a red | blue split backdrop with a clock whose hands run **counter-clockwise**, a clockwise-turning inner ring, « « « rewind arrows, a flash when it starts, and a "Time Cage" tab with the turns left. It shows on both sides of the arena, like the other fields.
  - Light and Dark Domain replace each other (only one domain at a time); **Time Cage runs independently** of them and of Sky Current. When it is active together with a domain or wind, the domain/wind keeps its backdrop and the clock is drawn faintly on top (50%), so nothing hides anything else.
  - Fix: the mid-turn `anim` message from the server did not contain the Time Cage turns, so the effect would have disappeared while a turn was being played. It is now included.

## What is new in v16 (four slow heavy hitters for Time Cage teams)

Characters with very low SPE and big HP/ATK, made to team up with the Time Cage setters (Hit, Shikamaru Nara). When Time Cage is up the slower character moves first, so they hit before everything. Outside Time Cage they move last, which is where **Mastermind** (+30% damage when moving after the foe) pays off. There is no Steel type in this game, so Weapon / Earth stand in for "steel".

| Character | Types | HP/ATK/DEF/SPA/SPD/SPE | Abilities | Moves |
|---|---|---|---|---|
| Choji Akimichi (Naruto, Shikamaru's partner) | Earth/Martial | 130/125/100/30/90/45 | Guts, Iron Body, Mastermind | Human Boulder, Spiked Human Boulder, Partial Expansion Hammer, Butterfly Mode |
| Broly (Dragon Ball, Hit's partner) | Energy/Martial | 125/140/90/75/85/40 | Last Resolve, Bloodlust, Mastermind | Eraser Cannon, Gigantic Meteor, Gigantic Fist Barrage, Legendary Rage |
| Edward Newgate (Whitebeard) | Earth/Weapon | 130/115/95/75/90/35 | Conqueror Aura, Ruthless Pride, Thrill of Battle | Gura Gura Quake, Bisento Slash, Shockwave Tsunami, Emperor's Haki |
| Kaido | Beast/Fire | 140/130/95/60/85/35 | Iron Body, Guardian Oath, Mastermind | Thunder Bagua, Blast Breath, Dragon Tail Smash, Immortal Dragon Body |

16 new moves, all with effect codes the engine already knows (every one is covered by `test-moves.js`). Hidden tags added (Choji under Naruto, Broly under Dragon Ball, Whitebeard and Kaido under One Piece). Simulator (random 5v5, the bot does not use Time Cage on purpose): about 55% for Choji, 56% for Whitebeard, 50% for Kaido and 47% for Broly. Run `npm run images` on your computer and commit `images.json` (4 new empty entries). Data: 152 characters, 614 moves.

---
## What is new in v15 (two fake-out moves, two new characters, Hit and Shikamaru reworked)

**Two new fake-out style moves** (effect code `fakeout`):
- **Utsusemi** (Shadow, physical, power 50, priority +1), used by **Yoruichi Shihouin**.
- **Vanishing Drive** (Shadow, special, power 50, priority +1), used by **Tetsuya Kuroko** (Kuroko's Basketball).
- Both deal damage and make the target **flinch**: if the target has not moved yet this turn it loses its move (no PP spent). The flinch lasts only that turn. It does not happen if the move misses, if the target is protected by a Shield, if the target already moved (for example it used a higher priority move) or if the target is switching out. **Unbroken Soul** is immune (its text is now "Immune to Fear, Confusion and Flinch"). The engine keeps the mark in `flinch`, checks it in `use()` and clears it at the end of every turn and whenever a character leaves the field. There is a new *Flinch* card in the Effects sheet (`info.js`).

**New characters** (hidden tags added: Yoruichi under Bleach, Kuroko under a new "Kuroko's Basketball" line):

| Character | Types | HP/ATK/DEF/SPA/SPD/SPE | Abilities | Moves |
|---|---|---|---|---|
| Yoruichi Shihouin | Shadow/Martial | 68/90/62/50/70/120 | Flash Motion, Precise Form, Adrenaline Rush | Utsusemi, Shunko Strike, Flash Goddess Kick, Shunpo Mirage |
| Tetsuya Kuroko | Shadow/Neutral | 78/45/72/112/98/105 | Precise Form, Poker Face, Calm Flow | Vanishing Drive, Phantom Shot, Ignite Pass Kai, Misdirection |

Six new supporting moves were added for them (Shunko Strike, Flash Goddess Kick, Shunpo Mirage, Phantom Shot, Ignite Pass Kai, Misdirection). Precise Form (+50% for power 60 or less) fits the power 50 fake-outs. Yoruichi's stats were tuned with `npm run sim`: with the first draft (SPE 130, ATK 105) she won 62% of random 5v5 matches, with the final numbers about 53%; Kuroko is at about 51%.

**Hit and Shikamaru Nara** (effect code `firstN`: power N if the user moves before the target, otherwise the normal power; a foe that just switched in counts as "has not moved"):
- **Hit**: SPE 105 -> 90. **Pocket Time Strike** is no longer a priority +1 move: power 50, **power 100 if Hit moves first**, 10 PP.
- **Shikamaru Nara**: **Shadow Stitch** is now power 70, **power 150 if he moves first**, 10 PP. With Time Cage (his own Shadow Trap Field) the slow user moves first, which is the point.
- In the move list the power is shown as `Power 50 / 100` and `Power 70 / 150`. In the simulator Shikamaru went from about 43.6% to about 46.5%; Hit stays at about 49%.

**Tests.** New `test-flinch.js` (`npm run test:flinch`, also part of `npm test`): fake-out against a faster foe, flinch lasting one turn, higher priority foe, Shield, switching, Unbroken Soul, two fake-outs, Time Cage, a foe knocked out, `firstN` in real rounds and in Time Cage, and the data of the new characters. `test-moves.js` got behaviour checks for `fakeout` and `firstN`. Data: 148 characters, 598 moves.

**After adding characters:** run `npm run images` on your computer and commit `images.json` (the two new entries are empty).

---
## What is new in v14 (status rework, tidier code, rate limits, installable app)

**Status rules.**

| Status | End of every turn | Extra cost | Other effect |
|---|---|---|---|
| Burn | 1/16 max HP (was 1/8) | 1/16 max HP each time it uses a **physical** move | ATK x0.75 (was x0.6) |
| Seal | 1/16 max HP | 1/16 max HP each time it uses a **special attack** move (status moves are free now) | SPA x0.75 |
| Bleed | 1/16 max HP | 1/16 max HP each time it uses a physical or special attack move (status moves are free) | none |
| Frostbite | none | none | **Status (non-damaging) moves cannot be used**; physical and special attacks still work. Wears off after 2 turns (was: physical moves blocked) |

While frostbitten the status moves are greyed out on the move buttons ("Blocked by Frostbite"). If nothing is left to use (only status moves, or no PP), **Last Stand** takes over, the same way it already did at 0 PP. The server refuses a blocked move, and the bot and the inactivity auto-pick never choose one. The numbers live in `BURN_ATK`, `SEAL_SPA`, `DOT` and `blocked()` in `engine.js`; the Statuses sheet (`info.js`) was updated and a test checks that it matches the engine.

**Bug found by the new move test and fixed.** *Grasp Heart* (`seal50`) used to give the target a nameless status called "seal50". It now has a 50% chance to inflict Seal, as its description says.

**Technical hygiene.**

1. **`index.html` was split** (97 KB -> 6 KB): `style.css`, `app.js` (the game client), `titan-art.js` (Titan portraits), `info.js` (move and status texts, also used by the tests) and `pwa.js` (service worker + install button). The server reads them once at start and puts a content hash in the links (`/app.js?v=3fa9c1...`): the browser keeps a file for a year and still loads the new one after every deploy. All text files are gzipped and answer `304` to `If-None-Match`. After editing a client file, restart the server (the files are read at start).
2. **Rate limit per IP** (`ratelimit.js`). Defaults (change them with environment variables on Render):

   | Variable | Default | Limits |
   |---|---|---|
   | `RATE_HTTP` | 300 | HTTP requests per IP per minute (a page load is about 15). Answer: `429` + `Retry-After`. `/health` is never limited |
   | `RATE_WS_CONNECT` | 30 | new WebSocket connections per IP per minute |
   | `RATE_WS_OPEN` | 10 | WebSocket connections open at the same time per IP |
   | `RATE_WS_MSG` | 300 | WebSocket messages per IP per 10 s (the per-connection limit of 80 stays) |
   | `RATE_START` | 30 | search / create / join / bot actions per IP per minute |
   | `TRUST_PROXY_HOPS` | 0 | 0 = the IP is the first address in `X-Forwarded-For`. Set it to the number of proxies in front of the server (Render: try 1) to use the address the proxy added, which a player cannot forge |
   | `RATE_LIMIT` | on | `off` switches all of it off |

   Many players behind one router (school, event) share one IP, so the limits are generous. Counters are in memory and cleaned every minute.
3. **More tests** (`npm test` runs all of them):
   - `test-moves.js`: **every one of the 590 moves** is used in the real engine and compared with the game's own description (`fxText`): accuracy, PP, the stat pair (ATK/DEF or SPA/SPD), STAB x1.5, super effective x2, multi-hit counts, chances of statuses and stat drops, drain, recoil, fixed damage, `byhp`, Monster form, priority and move order, Light/Dark Domain types, Time Cage, Sky Current, Death Mark, Trap, Shield, Evasion, sleep-only moves. An effect code without a check fails the test, so a new kind of move cannot be added untested.
   - `test-status.js`: Burn, Seal, Bleed and Frostbite rules and the Statuses sheet.
   - `test-ratelimit.js`: the limiter, the open-connection counter, IP detection.
   - `test-server.js`: starts the real server and checks the split files, caching headers, ETag/304, manifest, icons, service worker, offline screen and the rate limits over HTTP and WebSocket.
   - `test.js` (the stress test) now also uses `usable()`, like the server.
4. **PWA.** `manifest.webmanifest` (id, scope, 192/512 icons and a **maskable** icon), `apple-touch-icon.png`, `sw.js` (service worker) and `offline.html`. If the page cannot be loaded the player sees the **offline screen** (retries by itself when the connection returns). The app files and fonts are kept by the worker so an installed copy starts fast; battles still need the server, so the API and the WebSocket are never cached. **Install:** Chrome/Edge/Android show an **Install app** button next to the logo; on iPhone/iPad (Safari) the same button shows the Add to Home Screen steps. A service worker needs HTTPS (Render has it) or `localhost`.

---
## What is new in v13 (stability, search tags, rebalance)

**Hidden anime tags.** Every character carries invisible tags (its anime plus common abbreviations). Nothing in the UI shows them, but the lobby search finds them: type `one piece`, `jjk`, `aot`, `hxh`, `my hero academia`, `steins gate`... and every character of that anime appears. All words must match (`one piece` does not return One Punch Man), 1-2 letter words must be a whole word (`op` is One Piece), punctuation and accents are ignored (`one-piece`, `Steins;Gate`). The tags live in `ANIME_RAW` in `data.js` (one line per anime: `Title|alias;alias:id id id`). `npm run check` fails if a character has no tag.

**Bugs fixed (engine).**
- A fainted character could be healed back to life (for example when Mirror Trap or recoil killed the user before its drain / Crimson Feast healing). Healing and damage now ignore fainted characters.
- Entry abilities (Conqueror Aura, Frozen Throne) of the *first* player's lead did nothing against the second player's lead, and the same happened when both sides replaced a fainted character in the same turn. Both sides now enter first, then both entry abilities fire (`begin()` / `entry()` in `engine.js`).
- HP can never become `NaN`, and a missing choice no longer crashes a round.

**Bugs fixed (server).** An unexpected error while resolving a turn used to leave the match frozen for both players (the turn timer had already been cleared); the match is now ended cleanly. Dead connections are detected with a heartbeat. Stricter checking of incoming choices, `SIGTERM` handled for Render deploys, unknown file URLs return 404 instead of the game page, `favicon.ico` works, basic security headers.

**Bugs fixed (client).** Corrupt or old data in `localStorage` (team, saved teams, active slot) could stop the game at "Loading..."; every read is validated now, storage errors (private mode) are ignored, saved teams with removed characters are dropped. The socket reconnects with back-off (1 s up to 8 s), immediately when a phone wakes up or the network returns, never opens two sockets, and one malformed message cannot break the session. Search no longer re-renders the whole list on every keystroke.

**Responsive.** Safe areas (notches, home bar) on all sides, `100dvh` instead of `100vh` so browser toolbars on phones do not cut off sheets, no accidental horizontal scroll, no double-tap zoom delay on buttons, a compact layout for phones in landscape and for screens narrower than 360 px.

**Rebalance.** The suspicion was right: stat-lowering and status effects hit physical characters harder than special ones.
- Burn halved ATK and 24 of the 30 burn moves are special moves; Seal had no stat penalty at all. v13 made Burn ATK x0.6 and Seal SPA x0.75; v14 changed the status rules again (see the top).
- Of the six moves that lower a foe's offense, five lowered ATK and none lowered SPA. **Imperial Glare (Frieza) and Gaze of Obedience (Makima) now lower SPA by 2** instead of ATK.
- Stats were tuned with `npm run sim` (200 000 random 5v5 matches, four rounds; only characters more than 4.5 points away from the average were touched, by at most 9 points per round). Win rates before: 33 to 65 percent, standard deviation 6.9. After: about 41 to 58 percent, standard deviation 4.2. 94 characters changed (46 buffed, 48 nerfed). Largest buffs: Subaru Natsuki (HP+15 SPA+11 SPD+9), Thorfinn (HP+15 ATK+11 DEF+8), Inuyasha (HP+14 ATK+10 DEF+9), Spike Spiegel (HP+13 ATK+10 DEF+9), Hisoka Morow (HP+13 ATK+10 DEF+8), Emilia (HP+11 SPA+9 SPD+9). Largest nerfs: Sasuke (HP-16 SPA-19), Frieza (HP-15 SPA-18), Sukuna (HP-15 ATK-17), Katsuki Bakugo (HP-15 SPA-17), Itachi (HP-14 SPA-17), Frieren (HP-14 SPA-17).
- Physical vs special: 65 characters have more ATK than SPA, 57 the opposite, 24 are even; 78 lean on physical moves and 56 on special ones. That gap is mild, so no character was converted; the fixes above target the real cause (burn and ATK drops).

**Tests.** `npm test` runs the data check plus an engine stress test (3 000 random battles with random moves and switching, invariants checked every round). `npm run sim` was updated to use the shared battle start.

---
## Run locally
```bash
npm install
npm start
```

Deploy the repository to Render as a Node web service. Build command: `npm install`; start command: `npm start`.

## Scripts
| Command | What it does |
|---|---|
| `npm start` | Runs the server. It checks `data.js` first and refuses to start if something is wrong. |
| `npm run check` | Only the data check (also good for a pre-commit hook or CI). |
| `npm run images` | Fills empty entries in `images.json` (run locally, then commit the file). |
| `npm run sim` | Balance simulator (see below). |
| `npm test` | Everything: data check, engine stress test, status rules, all moves vs. their descriptions, rate limiter, real-server test. |
| `npm run test:engine` / `test:status` / `test:moves` / `test:flinch` / `test:ratelimit` / `test:server` | One part of the test suite. |

## Data check
`validate-data.js` runs at every start. It stops the server (so a Render deploy fails instead of breaking a match later) when: a move name used by a character does not exist; a character has other than 4 moves or 3 different abilities; a move or character name appears twice; an ability has no description in `INFO`; a move effect is not one the engine understands; types, stats, accuracy or PP are invalid; or a line in the `|` lists has the wrong number of fields. Blank lines in the lists are skipped. Warnings (a move shared by two characters, an unused move) are only printed.

## Data over HTTP
The lists of characters, moves, abilities and the type chart are served by `GET /api/data` (gzip, `ETag`, so a repeat visit costs a `304`), images by `GET /api/images`. The WebSocket only carries the session and the battle. Fonts (Bangers, Nunito) live in `fonts/` and are served by the server, no Google Fonts.

## Multiplayer

1. **Build a team** of exactly 5 *different* characters (each with one of its own abilities).
2. Press **Save team**. Battle buttons stay locked until the team is valid *and* saved. Up to 10 teams can be saved, loaded and deleted in the sidebar (stored in the browser). Changing the team after saving unlocks nothing until you save again.
3. Pick a mode:
   - **Find match** - quick matchmaking against the next player searching.
   - **Create room** - private (share the code or the *Copy invite link* button) or **Public** (listed under *Open rooms* for everybody). Rooms close after 15 minutes without an opponent.
   - **Join room** - type a 5-character code, press a public room's *Join*, or open an invite link (`/?room=CODE`).
   - **Play vs Bot** - unchanged.
4. After a match: **Rematch**, or **Leave / back** (leaving a running match is a forfeit and asks for confirmation).

**Restarts:** every match, room and search lives in server memory. After a deploy or when the free Render plan wakes up, a returning player gets the message "The server was restarted, so your match was lost" and lands in the lobby. Each server start has its own id; the client notices a change.

The server re-validates every team (5 unique characters, valid abilities), sanitizes names, limits message rate, closes stale rooms and keeps a 60 s reconnect window if a player's connection drops. `GET /health` returns `ok` (use it as the Render health check path).

## Battle field effects

- **Sacred Light Domain / Festival Glow:** lasts 5 turns. Light-empowered types: Divine, Light, Spirit, Nature, Water, Wind and Cosmic.
- **Eclipse Domain / Decay Domain:** lasts 5 turns. Dark-empowered types: Shadow, Demon, Poison, Fire, Psychic, Beast and Reality.
- **Multi-hit moves** are shown one hit at a time (e.g. -25, -25, -25). The engine records the target's HP after every hit and the server sends one frame per hit.
- Each arena type list contains 7 types; no type appears in both lists. Empowered attacks deal 1.5× damage.
- **Time Cage:** reverses Speed-based move order for 5 turns. Move priority still takes precedence.
- **Sky Current:** doubles the user's entire team's Speed for 4 turns.
- **Death Mark:** the marked active character's counter goes 2 → 1 → 0 at the end of turns. At 0 it faints. Switching that character out clears the mark. Death Mark does not prevent switching.

## New characters

| Character | Role |
|---|---|
| Borsalino (Kizaru) | Sacred Light Domain |
| Tengen Uzui | Festival Glow |
| Griffith | Eclipse Domain |
| Tomura Shigaraki | Decay Domain |
| Hit | Time Cage |
| Shikamaru Nara | Time Cage |
| Temari | Sky Current |
| Keigo Takami (Hawks) | Sky Current |
| Ainz Ooal Gown | Death Mark Decree |
| Hidan | Death Mark Curse |

## Added in v10

| Character | Anime | What makes it special |
|---|---|---|
| Atem (Yami Yugi) | Yu-Gi-Oh! | **Mirror Trap**: the first damaging hit after switching in costs the attacker 1/6 of its max HP; Mirror Force shield, Slifer Thunder Force |
| Seto Kaiba | Yu-Gi-Oh! | **Ruthless Pride**: moves with power 100+ deal x1.25; Burst Stream of Destruction |
| Baki Hanma | Baki | Oni Blood + Endless Combo: Hanma Barrage always hits the maximum number of times |
| Gabimaru the Hollow | Hell's Paradise | Bleed, Smoke Bomb Veil (Blind), Tao Restoration; Hollow Rebirth |
| David Martinez | Cyberpunk: Edgerunners | Fastest newcomer: Sandevistan Overdrive (+2 SPE), priority Afterimage Strike, Mantis Blade Frenzy |
| Okarun | Dandadan | Turbo Dash (priority), Curse Wail (Fear), Turbo Granny Full Form; Flash Motion |
| Allen Walker | D.Gray-man | **Exorcist Eye**: resisted attacks deal neutral damage (the x1/2 badge on move buttons disappears too) |
| Revy (Two Hands) | Black Lagoon | Dual Beretta Barrage hits 3-5 times; 12% crit chance |
| Hyakkimaru | Dororo | **Reclaimed Body**: on KO restores 25% max HP; Reclaim Strike drains, Soul Sight raises Evasion |

New characters have empty entries in `images.json`; run `npm run images` once on your computer (or edit the URLs by hand) and commit the file.

## Added in v12

**Titan Shift.** Five characters can turn into a Titan. The first time their HP drops below 75% the portrait changes and one stat goes to the maximum (x2.5, the same as +3 stages) until the battle ends. Healing or switching out does not undo it, and a stat stage on that stat no longer counts.

| Character | Ability | Stat at maximum |
|---|---|---|
| Eren Yeager | Attack Titan | ATK |
| Reiner Braun (new) | Armored Titan | DEF |
| Annie Leonhart (new) | Female Titan | SPA |
| Ymir (new) | Jaw Titan | SPE |
| Armin Arlert (new) | Colossal Titan | SPD |

The Titan ability is the default (first) ability of these characters, so a player can still pick one of the other two instead. The table lives in `TITANS` in `data.js`, the rule in `hurt()` and `stat()` in `engine.js`. The form portrait comes from `images.json` under the key `<id>_titan` (for example `eren_titan`). While that entry is empty the game draws its own Titan portrait, so nothing is missing. Paste a URL into the entry to use real art.

**Other new characters:** Kenpachi Zaraki (Thrill of Battle), Endeavor (Prominence Burn), Esdeath (Frozen Throne).

| New ability | Effect |
|---|---|
| Thrill of Battle | Takes 25% less damage while below 50% HP |
| Prominence Burn | Fire moves have an extra 30% chance to burn the target |
| Frozen Throne | On entry the foe's SPE drops by 1 stage |

**Statuses sheet.** A new **Statuses** button sits between the sort menu and **Type Chart** (and next to Type chart on the battle screen). It explains every status and battle effect with the exact numbers the engine uses.

**Fixes.** Type pills no longer stick out of team cards (the info column could grow wider than the card). The two buttons on the team cards on wide screens now have their own column, so long names like Hyakkimaru are no longer covered.

**Type and stat corrections** (only the clearly wrong ones): Roy Mustang Fire/Tech became Fire/Wind (he has no Tech move and uses Oxygen Control), Rintaro Okabe Time/Space became Time/Reality (he has no Space move), Madara Uchiha Shadow/Cosmic became Fire/Cosmic (his moves are Fire and Cosmic, and his SPA went from 125 to 115 to compensate). Keigo Takami (Hawks) and Shinobu had their ATK and SPA swapped (all of their damaging moves are physical) and got a little more HP and bulk, since both sat at the bottom of the win rates.

New characters have empty entries in `images.json`. Run `npm run images` once on your computer and commit the file.

## Extra characters (one per anime)

Shinji Ikari (Evangelion), Mugen (Samurai Champloo), Akame (Akame ga Kill!), Shinra Kusakabe (Fire Force), Mikey Sano (Tokyo Revengers), Sebastian Michaelis (Black Butler), Maka Albarn (Soul Eater), Rin Okumura (Blue Exorcist), Ai Hoshino (Oshi no Ko), Alucard (Hellsing Ultimate), Shinichi Izumi (Parasyte), Simon (Gurren Lagann), Ryuko Matoi (Kill la Kill), Ippo Makunouchi (Hajime no Ippo). Each has 4 unique moves and 3 abilities.

## Character images
Every character has its own URL in `images.json`. Empty entries are filled automatically when the server starts (AniList, then MyAnimeList). To fix a picture, replace its URL and restart; filled entries are never overwritten.

**After adding characters:** run `npm run images` on your computer and commit `images.json`. On Render the file is wiped by every deploy, so a character without a committed image is looked up again after each deploy (about 2 s per character). The server prints a note at start when entries are empty. Set `IMAGE_LOOKUP=off` on Render to use only the committed file.

Battle animations update each active HP bar after the faster action resolves, before showing the slower action's damage.

## Layout & icon

- There are exactly three icon files, all made from the same red/blue artwork: `icon.png` (1024 px, the source), `icon-512.png` and `icon-192.png`. The logo in the top-left, the favicon, the Apple home-screen icon and the PWA manifest all use `icon-192.png` / `icon-512.png`. To change the icon, replace `icon.png` and re-export the two smaller sizes.
- `style.css` is a single stylesheet (tokens, base, lobby, modals, battle, responsive) with no overriding layers. Put new rules in the right section instead of at the end. `index.html` only holds the markup.
- The team sits in a full-width dock above the character list. On phones a bottom bar offers the next step: Add, Save team, Battle or Cancel.

## Battle screen
- **Top bar:** turn number, whose move it is, active field effects and a countdown bar (blue, amber under 20 s, red and pulsing under 10 s). The bar sticks to the top on phones.
- **Moves** show **×2 / ×4** (green) or **×½ / ×¼** (red) against the opponent's current character. Fixed-damage and status moves have no badge. **Type chart** is one tap away and outlines the opponent's and your active types.
- **Last events:** the last 3 lines sit right under the fighters (tap to show the whole turn); **Full log** opens the history grouped by turn.
- Damage and healing appear as numbers over the portrait; statuses and stat stages are icons next to the HP bar.
- Desktop: opponent's remaining characters top-left, your team bottom-right. Phones: dots inside each fighter card.

## Battle rules (v6)

- **One stat change at a time.** A fighter can hold a single stat stage (e.g. ATK +2). A change on another stat replaces it, and the battle log says so. Every ability that changes stats works in stages (Bloodlust, Rage Awakening, Rival Fire, Pride Surge: +1 stage; Chaos Heart: a random stat +1 when nothing is active), so effects can no longer stack on top of a setup move. Switching out resets it.
- **Burn**, **Seal**, **Bleed** and **Frostbite**: see the table at the top (v14).
- **Poison** deals 1/16, 2/16, then 3/16 of max HP per turn (capped) and the counter resets when the character switches out.
- **Freeze** thaws with 30% per turn and always after 2 lost turns. **Sleep** lasts 1-3 turns.
- **Fixed-damage moves** (Serious Series Punch, Name Written, Soul Crush-type, Execution-type) were toned down and scale slightly (x0.8 to x1.15) with the user's ATK/SPA.
- **Turn limit (50):** more living characters wins, then more remaining HP%. Only a perfect tie is a draw.
- **Inactivity:** after 60 s the server auto-picks a move; 3 missed turns in a row (`MAX_AFK` in `server.js`) = forfeit.
- **Damage** was lowered (`DMGK` in `engine.js`, 22 -> 12), so a typical KO takes about 3 hits instead of 2.
- **Neutral** is now super effective against Space, Time and Reality and only resisted by Earth.
- **Moves:** all 126 characters have 4 moves that nobody else has (504 moves total).

## Balance simulator

`node sim.js` runs the real battle engine without the network (1v1 round robin + random 5v5 teams) and prints the top/bottom win rates. `node sim.js teams 40000` or `node sim.js 1v1 6` for a single mode. After changing stats or moves, run it again and look for anyone far from 50% (the bot AI is simple, so use it to compare characters, not as an absolute truth). `engine.js` holds the battle rules, `server.js` only networking.

## Battle zone effects
Each side has a backdrop behind its fighter and team card, with a tab showing the turns left.
- **Sky Current / Great Gale Tailwind:** animated wind streaks behind the side that has it (both players see both sides).
- **Sacred Light Domain / Festival Glow:** golden light with rays and sparks. The field is global, so it shows on both sides.
- **Eclipse Domain / Decay Domain:** dark purple fog and an eclipse ring on both sides.

## Precise Form
Every character with Precise Form has at least one attack with power 60 or less (Shinobu, Temari, Asuna, Spike have two).

## Characters added: King, Buggy, Tony Tony Chopper, Jinbe

| Character | Types | Abilities (first = default) | Moves |
|---|---|---|---|
| King | Martial / Psychic | **King Engine**, Mistaken Legend, Gamer Reflex | Hidden Fist of the Strongest (125 power, 65 acc), Gamer's Dash (priority +1), Button Mash Combo (2-5 hits), Terrifying Presence (Fear) |
| Buggy | Weapon / Fire | **Chop-Chop Immunity**, Clown's Fortune, Flashy Showman | Buggy Ball Cannon, Bara Bara Slash, Reckless Circus Charge (25% recoil), Flashy Smokescreen (-1 accuracy) |
| Tony Tony Chopper | Beast / Nature | **Monster Point**, Doctor's Orders, Snow Reindeer | Emergency Medicine (heal 50%), Guard Point (70 power, heals 25% of damage dealt), Heavy Gong (100), Monster Point Crush (80, or 120 in Monster form) |
| Jinbe | Water / Martial | **Fish-Man Instinct**, Sea Karate Mastery, Loyal Heart | Fish-Man Karate (85), Vagabond Drill and Ocean Current Throw (power from the foe's base HP), Water Shot (90 special) |

New rules in `engine.js`:
- **King Engine:** before every move of the foe, 20% that it is frightened and loses the move (no PP spent). Unbroken Soul is immune.
- **Chop-Chop Immunity:** attacks with an effective power of 100 or more deal 50% less. **Clown's Fortune:** when a damaging foe attack misses Buggy, his SPE goes to +3. Like every stat change it replaces another stat change he has.
- **Recoil (`recoilN`):** the user loses N% of the damage it actually dealt. It is indirect damage, so Spirit Ward blocks it, and it can faint the user.
- **Monster Point:** the first time Chopper's HP drops below 50%, `form='monster'` for the rest of the battle (ATK x2.5, the same as +3 stages). Unlike a stage it survives switching and stat replacement. It happens once, healing above 50% does not end it, and a new battle starts without it. The server sends `form`, the client swaps the portrait to `images.json` key `chopper_monster` (put the Monster Chopper URL there; without it the normal picture is used and the card still glows with a Monster chip).
- **Fish-Man Instinct:** when the battle is created, Jinbe gets one random trait (Ocean's Protection: -20% damage taken; Fish-Man Strength: physical attacks +25%; Master of the Sea: DEF +1 stage the first time HP drops below 50%). It never changes during the battle and is shown on his card and in the log.
- **`byhpN` moves:** power = N% of the target's **base HP stat** from `data.js` (min 40, max 125); current HP is ignored. The move button shows the real power against the current opponent.
- **`drain25`:** heals 25% of the damage dealt. **`monster`:** power 80, or 120 in Monster form.

