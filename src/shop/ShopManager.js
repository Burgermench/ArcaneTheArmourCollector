/**
 * Shop Manager
 * Handles the shop UI and item purchasing
 */
class ShopManager {
    constructor() {
        this.container = null;
        this.items = [];
        this.player = null;
    }
    
    show(player) {
        this.player = player;
        this.loadShopItems();
        
        this.container = document.createElement('div');
        this.container.className = 'shop-container';
        this.container.id = 'shop';
        
        let itemsHtml = this.items.map((item, index) => `
            <div class="shop-item" data-item-index="${index}">
                <div>
                    <h3 style="color: ${item.color}">${item.name}</h3>
                    <p>${item.description}</p>
                    <p>Type: ${item.type} | Rarity: ${item.rarity}</p>
                    ${this.getStatsHtml(item)}
                </div>
                <div>
                    <p><strong>${item.price} Gold</strong></p>
                    <button class="menu-button" onclick="shopManager.buyItem(${index})">Buy</button>
                </div>
            </div>
        `).join('');
        
        this.container.innerHTML = `
            <h1>SHOP</h1>
            <p>Your Gold: <span id="player-gold">${player.gold}</span></p>
            <div id="shop-items">
                ${itemsHtml}
            </div>
            <button class="menu-button" id="close-shop">Close</button>
        `;
        
        document.getElementById('ui-overlay').appendChild(this.container);
        
        document.getElementById('close-shop').addEventListener('click', () => {
            this.hide();
        });
        
        // Make shop manager globally accessible for button clicks
        window.shopManager = this;
    }
    
    getStatsHtml(item) {
        let stats = [];
        if (item.damageBonus > 0) stats.push(`+${item.damageBonus} Damage`);
        if (item.healthBonus > 0) stats.push(`+${item.healthBonus} Health`);
        if (item.speedBonus > 0) stats.push(`+${item.speedBonus} Speed`);
        if (item.defense > 0) stats.push(`+${item.defense} Defense`);
        
        return stats.length > 0 ? `<p class="item-stats">${stats.join(', ')}</p>` : '';
    }
    
    loadShopItems() {
        // Load items from ItemDatabase
        this.items = ItemDatabase.getShopItems();
    }
    
    buyItem(itemIndex) {
        const item = this.items[itemIndex];
        
        if (this.player.spendGold(item.price)) {
            // Add item to player inventory
            if (this.player.addToInventory(item)) {
                console.log(`Purchased ${item.name} for ${item.price} gold`);
                this.updateGoldDisplay();
                alert(`Purchased ${item.name}!`);
            } else {
                // Inventory full, refund
                this.player.addGold(item.price);
                alert('Inventory is full!');
            }
        } else {
            alert('Not enough gold!');
        }
    }
    
    updateGoldDisplay() {
        const goldElement = document.getElementById('player-gold');
        if (goldElement) {
            goldElement.textContent = this.player.gold;
        }
    }
    
    hide() {
        if (this.container) {
            this.container.remove();
            this.container = null;
        }
    }
    
    update(deltaTime) {
        // Update shop animations if needed
    }
}
