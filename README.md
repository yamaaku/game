# Celaena Sardothien — Assassin's Blade RPG

A complete browser RPG built with Phaser.js inspired by the Throne of Glass series.

## Quick Start

```bash
npm install
npm start
```

Open http://localhost:3000

## Controls

| Key | Action |
|-----|--------|
| WASD / Arrows | Move |
| Space | Jump |
| Left Click | Light Attack |
| Right Click | Heavy Attack |
| Shift | Sprint |
| E | Interact / Talk to NPC |
| I | Inventory |
| Tab | Quest Log |
| H | Quick Heal (uses potion) |
| Ctrl | Toggle Stealth |
| Q | Dodge Roll |

## Game Features

- **20 Levels** across 7 Acts
- **Combat System** — Light/heavy attacks, dodge roll, stealth kills
- **Enemy AI** — Patrol, chase, attack states; boss enemies
- **Dialogue System** — Branching dialogue with choices
- **Quest System** — Main + side quests with objectives
- **Inventory** — Weapons, armor, consumables, quest items
- **Weather** — Rain, fog, snow, storm (with gameplay effects)
- **Save/Load** — Auto-saves between levels (localStorage)
- **XP & Leveling** — Gain XP, level up, improve stats

## World

| Act | Region | Levels |
|-----|--------|--------|
| 1 | Endovier Mines | 1–3 |
| 2 | Caravan Route | 4–5 |
| 3 | Mountain/Forest | 6–7 |
| 4 | Oakwald Forest | 8–9 |
| 5 | Rifthold Capital | 10–12 |
| 6 | Champion Trials | 13–15 |
| 7 | Castle Mystery | 16–18 |
| Final | Glass Castle | 19–20 |

## Azure Deployment

1. Push to GitHub
2. Create **Azure Static Web Apps** resource
3. Connect to your GitHub repo
4. Set **App Location** to `public`
5. The included GitHub Actions workflow deploys automatically

Your game will be live at: `https://yourapp.azurestaticapps.net`

## Project Structure

```
public/
├── index.html              # Main HTML + CSS + UI
├── staticwebapp.config.json
└── src/
    ├── main.js             # Phaser config + menu functions
    ├── engine/
    │   ├── game.js         # Main GameScene
    │   └── sceneManager.js # Level loading / collision
    ├── characters/
    │   ├── player.js       # Celaena — player logic
    │   ├── enemy.js        # Enemy AI (8 types)
    │   └── npc.js          # NPCs with dialogue
    ├── systems/
    │   ├── combat.js
    │   ├── dialogue.js
    │   ├── inventory.js
    │   ├── quests.js
    │   ├── saveSystem.js
    │   └── weather.js
    ├── levels/
    │   └── levelData.js    # All 20 level definitions
    └── ui/
        └── hud.js
```
