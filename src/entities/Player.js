/**
 * Player class
 * Represents the player-controlled character
 */
class Player extends Character {
    constructor(x, y) {
        super(x, y, {
            width: 50,
            height: 80,
            health: 100,
            maxHealth: 100,
            speed: 7,
            jumpForce: -15,
            damage: 15
        });
        
        // Player-specific properties
        this.gold = 0;
        this.experience = 0;
        this.level = 1;
        this.kills = 0;
        
        // Inventory
        this.inventory = [];
        this.maxInventorySize = 20;
    }
    
    update(deltaTime) {
        super.update(deltaTime);
        
        // Player-specific updates
    }
    
    addGold(amount) {
        this.gold += amount;
        console.log(`Player gained ${amount} gold. Total: ${this.gold}`);
    }
    
    spendGold(amount) {
        if (this.gold >= amount) {
            this.gold -= amount;
            return true;
        }
        return false;
    }
    
    addExperience(amount) {
        this.experience += amount;
        console.log(`Player gained ${amount} XP. Total: ${this.experience}`);
        
        // Check for level up
        const xpNeeded = this.getXPForNextLevel();
        if (this.experience >= xpNeeded) {
            this.levelUp();
        }
    }
    
    getXPForNextLevel() {
        return this.level * 100;
    }
    
    levelUp() {
        this.level++;
        this.experience = 0;
        
        // Increase stats
        this.maxHealth += 10;
        this.health = this.maxHealth;
        this.damage += 2;
        this.speed += 0.2;
        
        console.log(`Level up! Now level ${this.level}`);
    }
    
    addToInventory(item) {
        if (this.inventory.length < this.maxInventorySize) {
            this.inventory.push(item);
            return true;
        }
        return false;
    }
    
    removeFromInventory(itemIndex) {
        if (itemIndex >= 0 && itemIndex < this.inventory.length) {
            return this.inventory.splice(itemIndex, 1)[0];
        }
        return null;
    }
    
    onKill() {
        this.kills++;
        console.log(`Total kills: ${this.kills}`);
    }
}
