# Arcane: The Armour Collector

A 2D side-scrolling browser game with limb-physics based combat, inspired by classic flash games like "Arcane the Armour Collector" and "Boxhead", combined with modern .io game mechanics.

## Features

- **Limb-Physics Combat**: Realistic ragdoll physics for dynamic, physics-based fighting
- **Campaign Mode**: Progress through increasingly difficult levels
- **RPG Shop System**: Buy and equip weapons, armor, and items to improve your character
- **Character Progression**: Level up, gain experience, and unlock new abilities
- **Enemy AI**: Face intelligent bots with different types and behaviors
- **Multiple Levels**: Battle through various maps with unique challenges

## Getting Started

### Quick Start (No Installation)

Simply open `index.html` in a modern web browser to play the game!

### Development Setup

1. Clone the repository:
```bash
git clone https://github.com/Burgermench/ArcaneTheArmourCollector.git
cd ArcaneTheArmourCollector
```

2. Install dependencies (optional, for development server):
```bash
npm install
```

3. Start development server with live reload:
```bash
npm run dev
```

Or use a simple HTTP server:
```bash
npm start
```

4. Open your browser to `http://localhost:8080`

## Project Structure

The project is organized into modular components:

- **`src/core/`** - Core game engine and loop
- **`src/physics/`** - Physics engine with limb-based ragdoll system
- **`src/entities/`** - Player, enemies, and items
- **`src/renderer/`** - Graphics rendering and camera system
- **`src/ui/`** - Menus and HUD
- **`src/shop/`** - Shop system and inventory management
- **`src/campaign/`** - Level management and progression
- **`src/input/`** - Keyboard and mouse controls
- **`src/audio/`** - Sound effects and music
- **`src/utils/`** - Utility functions

See [STRUCTURE.md](STRUCTURE.md) for detailed documentation.

## Controls

- **Arrow Keys / WASD**: Move character
- **Space / W**: Jump
- **Z / J / Mouse Click**: Attack
- **ESC**: Pause menu

## Adding Your Own Content

### Adding Art Assets

Place your sprite images in `assets/sprites/`:
- Character sprites
- Weapon and armor sprites
- Background images
- UI elements

### Adding Levels

Edit `src/campaign/MapData.js` to add new levels with custom:
- Platforms and terrain
- Enemy spawns
- Difficulty settings

### Adding Items

Edit `src/shop/ItemDatabase.js` to add new weapons, armor, and items with custom:
- Stats and bonuses
- Rarity levels
- Prices

## Technology

- **Pure JavaScript** (ES5 compatible)
- **HTML5 Canvas** for rendering
- **No external dependencies** - runs entirely in the browser

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge (recommended)
- Firefox
- Safari
- Opera

## License

See [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Feel free to submit issues and pull requests.

## Roadmap

- [ ] Multiplayer support
- [ ] More levels and enemies
- [ ] Special abilities and combos
- [ ] Achievement system
- [ ] Save/load game progress
- [ ] Sound effects and music
- [ ] Mobile touch controls

## Credits

Inspired by:
- Arcane the Armour Collector (original flash game)
- Boxhead series
- Modern .io browser games
