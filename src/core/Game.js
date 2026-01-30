/**
 * Core Game class
 * Manages all game systems and coordinates between them
 */
class Game {
    constructor(canvas, config) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.config = config;
        
        // Initialize game systems
        this.stateManager = new StateManager();
        this.inputManager = new InputManager();
        this.physicsEngine = new PhysicsEngine(config.physics);
        this.renderer = new Renderer(this.ctx, canvas.width, canvas.height);
        this.audioManager = new AudioManager();
        
        // UI Systems
        this.menuManager = new MenuManager();
        this.shopManager = new ShopManager();
        this.campaignManager = new CampaignManager();
        
        // Game loop
        this.gameLoop = new GameLoop(this);
        
        // Player data
        this.player = null;
        this.currentLevel = null;
        
        console.log('Game initialized');
    }
    
    start() {
        console.log('Starting game...');
        
        // Show main menu
        this.stateManager.changeState('MAIN_MENU');
        this.menuManager.showMainMenu();
        
        // Start game loop
        this.gameLoop.start();
    }
    
    update(deltaTime) {
        const currentState = this.stateManager.getCurrentState();
        
        switch(currentState) {
            case 'MAIN_MENU':
                this.menuManager.update(deltaTime);
                break;
            case 'PLAYING':
                this.updateGameplay(deltaTime);
                break;
            case 'SHOP':
                this.shopManager.update(deltaTime);
                break;
            case 'PAUSED':
                // Game is paused, minimal updates
                break;
        }
    }
    
    updateGameplay(deltaTime) {
        // Update input
        this.inputManager.update();
        
        // Update physics
        if (this.player) {
            this.physicsEngine.update(deltaTime, [this.player, ...this.currentLevel.enemies]);
        }
        
        // Update level
        if (this.currentLevel) {
            this.currentLevel.update(deltaTime);
        }
    }
    
    render() {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        const currentState = this.stateManager.getCurrentState();
        
        switch(currentState) {
            case 'PLAYING':
                this.renderGameplay();
                break;
        }
        
        // Debug info
        if (this.config.debug) {
            this.renderDebugInfo();
        }
    }
    
    renderGameplay() {
        if (this.currentLevel) {
            this.renderer.render(this.currentLevel, this.player);
        }
    }
    
    renderDebugInfo() {
        this.ctx.fillStyle = 'white';
        this.ctx.font = '12px monospace';
        this.ctx.fillText(`FPS: ${this.gameLoop.fps.toFixed(1)}`, 10, 20);
        this.ctx.fillText(`State: ${this.stateManager.getCurrentState()}`, 10, 40);
    }
    
    startLevel(levelId) {
        console.log(`Starting level: ${levelId}`);
        this.currentLevel = this.campaignManager.loadLevel(levelId);
        this.player = new Player(100, 100);
        this.stateManager.changeState('PLAYING');
    }
}
