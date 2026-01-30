/**
 * HUD (Heads-Up Display)
 * Manages in-game UI elements
 */
class HUD {
    constructor() {
        this.elements = {};
        this.visible = true;
    }
    
    create() {
        const hudContainer = document.createElement('div');
        hudContainer.className = 'hud';
        hudContainer.id = 'game-hud';
        
        hudContainer.innerHTML = `
            <div class="hud-element" id="hud-health">
                <div class="health-bar">
                    <div class="health-bar-fill" id="health-fill"></div>
                </div>
                <span id="health-text">100/100</span>
            </div>
            <div class="hud-element" id="hud-gold">
                Gold: <span id="gold-amount">0</span>
            </div>
            <div class="hud-element" id="hud-level">
                Level: <span id="level-number">1</span>
            </div>
        `;
        
        document.getElementById('ui-overlay').appendChild(hudContainer);
        
        this.elements.healthFill = document.getElementById('health-fill');
        this.elements.healthText = document.getElementById('health-text');
        this.elements.goldAmount = document.getElementById('gold-amount');
        this.elements.levelNumber = document.getElementById('level-number');
    }
    
    update(player) {
        if (!player || !this.visible) return;
        
        // Update health bar
        const healthPercentage = (player.health / player.maxHealth) * 100;
        this.elements.healthFill.style.width = `${healthPercentage}%`;
        this.elements.healthText.textContent = `${player.health}/${player.maxHealth}`;
        
        // Update gold
        this.elements.goldAmount.textContent = player.gold;
        
        // Update level
        this.elements.levelNumber.textContent = player.level;
    }
    
    show() {
        this.visible = true;
        const hud = document.getElementById('game-hud');
        if (hud) hud.style.display = 'block';
    }
    
    hide() {
        this.visible = false;
        const hud = document.getElementById('game-hud');
        if (hud) hud.style.display = 'none';
    }
    
    destroy() {
        const hud = document.getElementById('game-hud');
        if (hud) hud.remove();
    }
}
