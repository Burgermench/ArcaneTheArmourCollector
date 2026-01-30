/**
 * Menu Manager
 * Handles menu creation and transitions
 */
class MenuManager {
    constructor() {
        this.currentMenu = null;
        this.uiContainer = document.getElementById('ui-overlay');
    }
    
    showMainMenu() {
        this.clearMenu();
        
        const menu = document.createElement('div');
        menu.className = 'menu';
        menu.id = 'main-menu';
        
        menu.innerHTML = `
            <h1>ARCANE: THE ARMOUR COLLECTOR</h1>
            <button class="menu-button" id="btn-play">Play Campaign</button>
            <button class="menu-button" id="btn-shop">Shop</button>
            <button class="menu-button" id="btn-settings">Settings</button>
        `;
        
        this.uiContainer.appendChild(menu);
        
        // Add event listeners
        document.getElementById('btn-play').addEventListener('click', () => {
            this.showCampaignSelect();
        });
        
        document.getElementById('btn-shop').addEventListener('click', () => {
            this.showShop();
        });
        
        this.currentMenu = menu;
    }
    
    showCampaignSelect() {
        this.clearMenu();
        
        const menu = document.createElement('div');
        menu.className = 'menu';
        menu.id = 'campaign-menu';
        
        menu.innerHTML = `
            <h1>SELECT LEVEL</h1>
            <button class="menu-button" id="btn-level-1">Level 1 - Tutorial</button>
            <button class="menu-button" id="btn-level-2">Level 2 - Forest Battle</button>
            <button class="menu-button" id="btn-level-3">Level 3 - Arena</button>
            <button class="menu-button" id="btn-back">Back</button>
        `;
        
        this.uiContainer.appendChild(menu);
        
        // Add event listeners
        document.getElementById('btn-level-1').addEventListener('click', () => {
            this.startLevel(1);
        });
        
        document.getElementById('btn-back').addEventListener('click', () => {
            this.showMainMenu();
        });
        
        this.currentMenu = menu;
    }
    
    showShop() {
        console.log('Opening shop...');
        // Shop will be handled by ShopManager
        this.clearMenu();
    }
    
    startLevel(levelId) {
        console.log(`Starting level ${levelId}`);
        this.clearMenu();
        // Game will handle level start
        if (window.game) {
            window.game.startLevel(levelId);
        }
    }
    
    clearMenu() {
        if (this.currentMenu) {
            this.currentMenu.remove();
            this.currentMenu = null;
        }
    }
    
    update(deltaTime) {
        // Update menu animations if needed
    }
}
