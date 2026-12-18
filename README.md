# Animon Arena
Anime-inspired turn-based battle game.

## Run locally
```bash
npm install
npm start
```

Deploy the repository to Render as a Node web service. Build command: `npm install`; start command: `npm start`.

## Multiplayer

1. **Build a team** of exactly 5 *different* characters (each with one of its own abilities).
2. Press **Save team**. Battle buttons stay locked until the team is valid *and* saved. Up to 10 teams can be saved, loaded and deleted in the sidebar (stored in the browser). Changing the team after saving unlocks nothing until you save again.
3. Pick a mode:
   - **Find match** - quick matchmaking against the next player searching.
   - **Create room** - private (share the code or the *Copy invite link* button) or **Public** (listed under *Open rooms* for everybody). Rooms close after 15 minutes without an opponent.
   - **Join room** - type a 5-character code, press a public room's *Join*, or open an invite link (`/?room=CODE`).
   - **Play vs Bot** - unchanged.
4. After a match: **Rematch**, or **Leave / back** (leaving a running match is a forfeit and asks for confirmation).

The server re-validates every team (5 unique characters, valid abilities), sanitizes names, limits message rate, closes stale rooms and keeps a 60 s reconnect window if a player's connection drops. `GET /health` returns `ok` (use it as the Render health check path).

## Battle field effects

- **Sacred Light Domain / Festival Glow:** lasts 5 turns. Light-empowered types: Divine, Light, Spirit, Nature, Water, Wind and Cosmic.
- **Eclipse Domain / Decay Domain:** lasts 5 turns. Dark-empowered types: Shadow, Demon, Poison, Fire, Psychic, Beast and Reality.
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

## Character images
Every character has its own URL in `images.json`. Empty entries are filled automatically when the server starts (AniList, then MyAnimeList). To fix a picture, replace its URL and restart; filled entries are never overwritten. Run locally once and commit `images.json` so Render uses the saved links.

Battle animations update each active HP bar after the faster action resolves, before showing the slower action's damage.

## Layout & icon

- The logo in the top-left is `icon.png`, served in small sizes as `icon-192.png`, `icon-512.png`, `favicon.png` (also used as the home-screen icon through `manifest.webmanifest`). Keep `icon.png` as the source and re-export those sizes if you change it.
- The team sits in a full-width dock above the character list. On phones a bottom bar offers the next step: Add, Save team, Battle or Cancel.
