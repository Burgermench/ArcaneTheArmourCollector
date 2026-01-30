# Project Structure

This document outlines the file structure and organization of the Arcane: The Armour Collector game project.

## Root Directory

```
ArcaneTheArmourCollector/
├── index.html              # Main HTML entry point
├── package.json            # NPM package configuration
├── .gitignore             # Git ignore rules
├── README.md              # Project documentation
├── STRUCTURE.md           # This file
│
├── assets/                # Game assets
│   ├── sprites/           # Character and object sprites
│   ├── audio/             # Sound effects and music
│   └── data/              # JSON data files (levels, items, etc.)
│
├── styles/                # CSS stylesheets
│   └── main.css           # Main stylesheet
│
└── src/                   # JavaScript source code
    ├── main.js            # Entry point and initialization
    │
    ├── core/              # Core game systems
    │   ├── Game.js        # Main game class
    │   ├── GameLoop.js    # Game loop and timing
    │   └── StateManager.js # Game state management
    │
    ├── physics/           # Physics engine
    │   ├── PhysicsEngine.js  # Main physics engine
    │   ├── LimbPhysics.js    # Ragdoll limb physics
    │   └── Collision.js      # Collision detection
    │
    ├── entities/          # Game entities
    │   ├── Character.js   # Base character class
    │   ├── Player.js      # Player character
    │   ├── Enemy.js       # Enemy AI and behavior
    │   └── Item.js        # Items and equipment
    │
    ├── renderer/          # Rendering system
    │   ├── Renderer.js    # Main renderer
    │   ├── Camera.js      # Camera system
    │   └── SpriteManager.js # Sprite loading and management
    │
    ├── ui/                # User interface
    │   ├── MenuManager.js # Menu system
    │   ├── HUD.js         # Heads-up display
    │   └── MainMenu.js    # Main menu screen
    │
    ├── shop/              # Shop system
    │   ├── ShopManager.js # Shop UI and logic
    │   ├── Inventory.js   # Player inventory
    │   └── ItemDatabase.js # Item definitions
    │
    ├── campaign/          # Campaign and levels
    │   ├── CampaignManager.js # Campaign progression
    │   ├── LevelManager.js    # Level creation
    │   └── MapData.js         # Level definitions
    │
    ├── input/             # Input handling
    │   └── InputManager.js # Keyboard/mouse input
    │
    ├── audio/             # Audio system
    │   └── AudioManager.js # Sound and music management
    │
    └── utils/             # Utility functions
        ├── Vector2D.js    # 2D vector math
        └── MathUtils.js   # Math helper functions
```

## Module Descriptions

### Core Systems (`src/core/`)
- **Game.js**: Main game class that coordinates all systems
- **GameLoop.js**: Handles the game loop, timing, and frame updates
- **StateManager.js**: Manages game states (menu, playing, paused, etc.)

### Physics (`src/physics/`)
- **PhysicsEngine.js**: Main physics calculations (gravity, friction, collisions)
- **LimbPhysics.js**: Ragdoll physics for character limbs
- **Collision.js**: Various collision detection methods

### Entities (`src/entities/`)
- **Character.js**: Base class for all characters with common properties
- **Player.js**: Player-controlled character with progression system
- **Enemy.js**: Enemy characters with AI behavior
- **Item.js**: Equipment and consumable items

### Rendering (`src/renderer/`)
- **Renderer.js**: Main rendering loop and drawing functions
- **Camera.js**: Camera positioning and following
- **SpriteManager.js**: Loading and managing sprite assets

### UI (`src/ui/`)
- **MenuManager.js**: Creates and manages game menus
- **HUD.js**: In-game heads-up display
- **MainMenu.js**: Main menu implementation

### Shop System (`src/shop/`)
- **ShopManager.js**: Shop UI and purchasing logic
- **Inventory.js**: Player inventory management
- **ItemDatabase.js**: Database of all available items

### Campaign (`src/campaign/`)
- **CampaignManager.js**: Campaign progression and level unlocking
- **LevelManager.js**: Level creation and management
- **MapData.js**: Level definitions and configurations

### Input (`src/input/`)
- **InputManager.js**: Keyboard and mouse input handling

### Audio (`src/audio/`)
- **AudioManager.js**: Sound effects and music playback

### Utilities (`src/utils/`)
- **Vector2D.js**: 2D vector mathematics
- **MathUtils.js**: Common math utility functions

## Assets Directory Structure

### `assets/sprites/`
Place your sprite images here:
- Character sprites (player, enemies)
- Equipment sprites (weapons, armor)
- UI elements
- Background images

### `assets/audio/`
Place your audio files here:
- Sound effects (.mp3, .ogg, .wav)
- Background music

### `assets/data/`
Place JSON data files here:
- Additional level configurations
- Item data
- Character stats

## Getting Started

1. Place your art assets in the `assets/` directory
2. Open `index.html` in a web browser to run the game
3. For development with live reload, run: `npm run dev`

## Development Notes

- All JavaScript files use ES5-compatible syntax for maximum browser compatibility
- The game uses vanilla JavaScript with no external dependencies
- The file structure is modular for easy expansion and maintenance
- Each system is independent and can be modified without affecting others
