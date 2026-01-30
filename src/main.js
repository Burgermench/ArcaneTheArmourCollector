/**
 * Main entry point for the game
 * Initializes all game systems and starts the game loop
 */

// Game configuration
const CONFIG = {
    canvas: {
        width: 1280,
        height: 720
    },
    physics: {
        gravity: 0.5,
        friction: 0.8
    },
    debug: true
};

// Initialize game on window load
window.addEventListener('load', () => {
    console.log('Initializing Arcane: The Armour Collector...');
    
    // Get canvas and set dimensions
    const canvas = document.getElementById('game-canvas');
    canvas.width = CONFIG.canvas.width;
    canvas.height = CONFIG.canvas.height;
    
    // Initialize game instance
    const game = new Game(canvas, CONFIG);
    
    // Make game globally accessible
    window.game = game;
    
    // Start the game
    game.start();
});
