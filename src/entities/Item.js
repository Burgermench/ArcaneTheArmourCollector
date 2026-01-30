/**
 * Item class
 * Represents equipment and consumable items
 */
class Item {
    constructor(config) {
        this.id = config.id;
        this.name = config.name;
        this.description = config.description || '';
        this.type = config.type; // 'weapon', 'armor', 'helmet', 'boots', 'consumable'
        this.rarity = config.rarity || 'common'; // 'common', 'uncommon', 'rare', 'epic', 'legendary'
        
        // Stats
        this.damageBonus = config.damageBonus || 0;
        this.healthBonus = config.healthBonus || 0;
        this.speedBonus = config.speedBonus || 0;
        this.defense = config.defense || 0;
        
        // Shop properties
        this.price = config.price || 100;
        this.sellPrice = Math.floor(this.price * 0.5);
        
        // Sprite/visual
        this.sprite = config.sprite || null;
        this.color = this.getRarityColor();
    }
    
    getRarityColor() {
        const colors = {
            common: '#FFFFFF',
            uncommon: '#1EFF00',
            rare: '#0070DD',
            epic: '#A335EE',
            legendary: '#FF8000'
        };
        return colors[this.rarity] || colors.common;
    }
    
    use(character) {
        // For consumable items
        if (this.type === 'consumable') {
            if (this.healthBonus > 0) {
                character.heal(this.healthBonus);
                console.log(`Used ${this.name}, healed for ${this.healthBonus}`);
                return true;
            }
        }
        return false;
    }
    
    static createItem(itemId) {
        // Factory method to create items from ID
        const itemData = ItemDatabase.getItem(itemId);
        if (itemData) {
            return new Item(itemData);
        }
        return null;
    }
}
