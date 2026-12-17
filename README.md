# Animon Arena
Anime-inspired turn-based battle game.

## Run locally
```bash
npm install
npm start
```

Deploy the repository to Render as a Node web service. Build command: `npm install`; start command: `npm start`.

## Battle field effects

- **Light Arena / Light Field:** lasts 5 turns. Light-empowered types: Divine, Light, Spirit, Nature, Water, Wind and Cosmic.
- **Dark Arena / Dark Field:** lasts 5 turns. Dark-empowered types: Shadow, Demon, Poison, Fire, Psychic, Beast and Reality.
- Each arena type list contains 7 types; no type appears in both lists. Empowered attacks deal 1.5× damage.
- **Trick Order:** reverses Speed-based move order for 5 turns. Move priority still takes precedence.
- **Tailwind:** doubles the user's entire team's Speed for 4 turns.
- **Perish:** the marked active character's counter goes 2 → 1 → 0 at the end of turns. At 0 it faints. Switching that character out clears the mark. Perish does not prevent switching.

## New characters

| Character | Role |
|---|---|
| Borsalino (Kizaru) | Light Arena |
| Tengen Uzui | Light Field |
| Griffith | Dark Arena |
| Tomura Shigaraki | Dark Field |
| Hit | Trick Order |
| Shikamaru Nara | Trick Order |
| Temari | Tailwind |
| Keigo Takami (Hawks) | Tailwind |
| Ainz Ooal Gown | Perish Decree |
| Hidan | Perish Curse |

Battle animations update each active HP bar after the faster action resolves, before showing the slower action's damage.
