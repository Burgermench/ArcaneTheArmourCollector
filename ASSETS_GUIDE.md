# Adding Your Art Assets

This guide explains how to integrate your existing art into the game.

## Directory Structure for Assets

```
assets/
├── sprites/          # All image files
│   ├── characters/   # Character sprites
│   ├── items/        # Weapon and armor sprites
│   ├── backgrounds/  # Background images
│   └── ui/          # UI elements
├── audio/           # Sound files
│   ├── sfx/        # Sound effects
│   └── music/      # Background music
└── data/           # JSON data files
```

## Adding Character Sprites

### Player Character
1. Place your player sprite sheets in `assets/sprites/characters/`
2. Update `src/renderer/Renderer.js` in the `renderCharacter()` method
3. Load sprites in `src/renderer/SpriteManager.js`

Example sprite loading:
```javascript
const spriteManager = new SpriteManager();
spriteManager.loadSprite('player-idle', 'assets/sprites/characters/player-idle.png');
spriteManager.loadSprite('player-run', 'assets/sprites/characters/player-run.png');
spriteManager.loadSprite('player-jump', 'assets/sprites/characters/player-jump.png');
```

### Enemy Sprites
Place enemy sprites in `assets/sprites/characters/` and follow the same pattern.

## Adding Equipment/Item Sprites

1. Place weapon and armor sprites in `assets/sprites/items/`
2. Update the item definitions in `src/shop/ItemDatabase.js`
3. Add sprite references to each item:

```javascript
'sword_basic': {
    id: 'sword_basic',
    name: 'Basic Sword',
    // ... other properties
    sprite: 'assets/sprites/items/sword-basic.png'
}
```

## Adding Background Images

1. Place background images in `assets/sprites/backgrounds/`
2. Update level definitions in `src/campaign/MapData.js`:

```javascript
1: {
    name: 'Tutorial Arena',
    background: 'grassland',  // Reference to your background
    // ...
}
```

3. Update the renderer to load and display backgrounds in `src/renderer/Renderer.js`

## Adding Sound Effects

1. Place audio files (.mp3, .ogg, .wav) in `assets/audio/sfx/`
2. Load sounds in your game initialization:

```javascript
const audioManager = new AudioManager();
audioManager.loadSound('jump', 'assets/audio/sfx/jump.mp3');
audioManager.loadSound('attack', 'assets/audio/sfx/attack.mp3');
audioManager.loadSound('hit', 'assets/audio/sfx/hit.mp3');
```

3. Play sounds at appropriate times:
```javascript
audioManager.playSound('jump'); // When player jumps
audioManager.playSound('attack'); // When attacking
```

## Adding Background Music

1. Place music files in `assets/audio/music/`
2. Load music tracks:

```javascript
audioManager.loadMusic('menu-theme', 'assets/audio/music/menu.mp3');
audioManager.loadMusic('battle-theme', 'assets/audio/music/battle.mp3');
audioManager.loadMusic('boss-theme', 'assets/audio/music/boss.mp3');
```

3. Play music when changing states:
```javascript
audioManager.playMusic('battle-theme'); // Start level music
```

## Sprite Animation

For animated sprites (sprite sheets), you'll need to:

1. Create an animation system or use the existing structure
2. Define frame dimensions and timing
3. Update the renderer to handle frame-by-frame rendering

Example structure for sprite sheet:
```javascript
{
    image: 'player-run.png',
    frameWidth: 64,
    frameHeight: 64,
    frameCount: 8,
    frameRate: 12  // fps
}
```

## Image Format Recommendations

- **PNG** for sprites with transparency (characters, items, UI)
- **JPEG** for backgrounds without transparency
- Keep sprite dimensions as powers of 2 when possible (32x32, 64x64, 128x128)
- Consider using sprite sheets for animations to reduce HTTP requests

## Audio Format Recommendations

- **MP3** for music (good compression, widely supported)
- **OGG** for sound effects (smaller file size)
- Provide fallback formats for browser compatibility

## Performance Tips

1. **Optimize Images**: Use tools like TinyPNG to reduce file sizes
2. **Sprite Sheets**: Combine multiple sprites into single images
3. **Lazy Loading**: Load assets only when needed
4. **Preloading**: Show a loading screen while assets load

## Example: Complete Asset Integration

Here's a complete example of integrating a new character:

1. Add sprite files:
```
assets/sprites/characters/hero-idle.png
assets/sprites/characters/hero-run.png
assets/sprites/characters/hero-attack.png
```

2. Load in SpriteManager:
```javascript
spriteManager.loadSprite('hero-idle', 'assets/sprites/characters/hero-idle.png');
spriteManager.loadSprite('hero-run', 'assets/sprites/characters/hero-run.png');
spriteManager.loadSprite('hero-attack', 'assets/sprites/characters/hero-attack.png');
```

3. Update renderer to use sprites:
```javascript
renderCharacter(character) {
    const spriteName = `${character.type}-${character.state}`;
    const sprite = this.spriteManager.getSprite(spriteName);
    
    if (sprite) {
        this.ctx.drawImage(sprite, character.x, character.y, 
                          character.width, character.height);
    } else {
        // Fallback to colored rectangle
        this.ctx.fillStyle = character.color;
        this.ctx.fillRect(character.x, character.y, 
                         character.width, character.height);
    }
}
```

## Testing Your Assets

1. Open `index.html` in a browser
2. Check the browser console for any loading errors
3. Use the browser's Network tab to verify assets are loading
4. Test all game states to ensure sprites appear correctly

## Common Issues

### Sprites Not Showing
- Check file paths are correct
- Verify file permissions
- Check browser console for 404 errors
- Ensure files are in the correct format

### Audio Not Playing
- Check file format compatibility
- Verify browser allows audio autoplay
- Check volume settings in AudioManager
- Some browsers require user interaction before playing audio

## Next Steps

1. Add your art assets to the appropriate directories
2. Update the sprite and audio loading code
3. Test thoroughly in multiple browsers
4. Consider adding a loading screen for asset preloading
5. Optimize assets for web performance

For more information, see [STRUCTURE.md](STRUCTURE.md) for the complete project structure.
