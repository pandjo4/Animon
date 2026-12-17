# Animon Arena
Anime-inspired turn-based battle game.

## Run locally
```bash
npm install
npm start
```

Deploy the repository to Render as a Node web service. Build command: `npm install`; start command: `npm start`.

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
