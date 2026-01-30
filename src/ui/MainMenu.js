/**
 * Main Menu
 * Handles the main menu screen
 */
class MainMenu {
    constructor() {
        this.container = null;
    }
    
    show() {
        this.container = document.createElement('div');
        this.container.className = 'menu';
        this.container.id = 'main-menu';
        
        this.container.innerHTML = `
            <h1>ARCANE: THE ARMOUR COLLECTOR</h1>
            <p>A 2D Side-Scrolling Fighter</p>
            <button class="menu-button" id="start-game">Start Game</button>
            <button class="menu-button" id="shop">Shop</button>
            <button class="menu-button" id="options">Options</button>
        `;
        
        document.getElementById('ui-overlay').appendChild(this.container);
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        document.getElementById('start-game').addEventListener('click', () => {
            this.onStartGame();
        });
        
        document.getElementById('shop').addEventListener('click', () => {
            this.onShop();
        });
        
        document.getElementById('options').addEventListener('click', () => {
            this.onOptions();
        });
    }
    
    onStartGame() {
        console.log('Starting game...');
        this.hide();
    }
    
    onShop() {
        console.log('Opening shop...');
    }
    
    onOptions() {
        console.log('Opening options...');
    }
    
    hide() {
        if (this.container) {
            this.container.remove();
            this.container = null;
        }
    }
}
