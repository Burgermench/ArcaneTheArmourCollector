/**
 * Game Loop
 * Handles timing and calls update/render at appropriate intervals
 */
class GameLoop {
    constructor(game) {
        this.game = game;
        this.lastTime = 0;
        this.fps = 60;
        this.running = false;
        this.animationFrameId = null;
    }
    
    start() {
        if (this.running) return;
        
        this.running = true;
        this.lastTime = performance.now();
        this.loop(this.lastTime);
        console.log('Game loop started');
    }
    
    stop() {
        this.running = false;
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
    }
    
    loop(currentTime) {
        if (!this.running) return;
        
        // Calculate delta time in seconds
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        // Calculate FPS
        this.fps = 1 / deltaTime;
        
        // Update game logic
        this.game.update(deltaTime);
        
        // Render game
        this.game.render();
        
        // Request next frame
        this.animationFrameId = requestAnimationFrame((time) => this.loop(time));
    }
}
