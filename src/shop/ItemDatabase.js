/**
 * Item Database
 * Contains all item definitions
 */
class ItemDatabase {
    static items = {
        // Weapons
        'sword_basic': {
            id: 'sword_basic',
            name: 'Basic Sword',
            description: 'A simple iron sword',
            type: 'weapon',
            rarity: 'common',
            damageBonus: 5,
            price: 50
        },
        'sword_steel': {
            id: 'sword_steel',
            name: 'Steel Sword',
            description: 'A well-crafted steel blade',
            type: 'weapon',
            rarity: 'uncommon',
            damageBonus: 12,
            price: 150
        },
        'sword_legendary': {
            id: 'sword_legendary',
            name: 'Arcane Blade',
            description: 'A legendary sword imbued with magic',
            type: 'weapon',
            rarity: 'legendary',
            damageBonus: 30,
            speedBonus: 2,
            price: 1000
        },
        
        // Armor
        'armor_leather': {
            id: 'armor_leather',
            name: 'Leather Armor',
            description: 'Light leather protection',
            type: 'armor',
            rarity: 'common',
            defense: 5,
            healthBonus: 10,
            price: 75
        },
        'armor_chain': {
            id: 'armor_chain',
            name: 'Chainmail',
            description: 'Sturdy chainmail armor',
            type: 'armor',
            rarity: 'uncommon',
            defense: 15,
            healthBonus: 25,
            price: 200
        },
        'armor_plate': {
            id: 'armor_plate',
            name: 'Plate Armor',
            description: 'Heavy plate armor',
            type: 'armor',
            rarity: 'rare',
            defense: 30,
            healthBonus: 50,
            speedBonus: -1,
            price: 500
        },
        
        // Helmets
        'helmet_basic': {
            id: 'helmet_basic',
            name: 'Iron Helmet',
            description: 'Basic head protection',
            type: 'helmet',
            rarity: 'common',
            defense: 3,
            healthBonus: 5,
            price: 40
        },
        
        // Boots
        'boots_speed': {
            id: 'boots_speed',
            name: 'Boots of Speed',
            description: 'Increases movement speed',
            type: 'boots',
            rarity: 'rare',
            speedBonus: 3,
            price: 300
        },
        
        // Consumables
        'potion_health': {
            id: 'potion_health',
            name: 'Health Potion',
            description: 'Restores 50 health',
            type: 'consumable',
            rarity: 'common',
            healthBonus: 50,
            price: 25
        }
    };
    
    static getItem(itemId) {
        return this.items[itemId] ? { ...this.items[itemId] } : null;
    }
    
    static getShopItems() {
        // Return items that should appear in shop
        return Object.values(this.items).map(item => new Item({ ...item }));
    }
    
    static getItemsByType(type) {
        return Object.values(this.items)
            .filter(item => item.type === type)
            .map(item => ({ ...item }));
    }
    
    static getItemsByRarity(rarity) {
        return Object.values(this.items)
            .filter(item => item.rarity === rarity)
            .map(item => ({ ...item }));
    }
}
