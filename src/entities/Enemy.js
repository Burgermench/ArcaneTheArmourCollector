/**
 * Enemy class
 * Represents enemy characters with AI behavior
 */
class Enemy extends Character {
    constructor(x, y, type = 'basic') {
        const config = Enemy.getEnemyConfig(type);
        super(x, y, config);
        
        this.type = type;
        this.ai = {
            state: 'idle',
            targetX: x,
            detectionRange: 300,
            attackRange: 60,
            target: null
        };
        
        // Reward drops
        this.goldDrop = config.goldDrop || 10;
        this.xpDrop = config.xpDrop || 25;
    }
    
    static getEnemyConfig(type) {
        const configs = {
            basic: {
                width: 50,
                height: 80,
                health: 50,
                maxHealth: 50,
                speed: 3,
                damage: 8,
                goldDrop: 10,
                xpDrop: 25
            },
            tough: {
                width: 60,
                height: 90,
                health: 100,
                maxHealth: 100,
                speed: 2,
                damage: 15,
                goldDrop: 25,
                xpDrop: 50
            },
            fast: {
                width: 45,
                height: 75,
                health: 40,
                maxHealth: 40,
                speed: 8,
                damage: 10,
                goldDrop: 15,
                xpDrop: 30
            }
        };
        
        return configs[type] || configs.basic;
    }
    
    update(deltaTime) {
        super.update(deltaTime);
        this.updateAI(deltaTime);
    }
    
    updateAI(deltaTime) {
        // Simple AI behavior
        if (!this.ai.target) return;
        
        const distanceToTarget = Math.abs(this.x - this.ai.target.x);
        
        if (distanceToTarget > this.ai.detectionRange) {
            // Out of range, idle
            this.ai.state = 'idle';
        } else if (distanceToTarget > this.ai.attackRange) {
            // Chase target
            this.ai.state = 'chasing';
            if (this.x < this.ai.target.x) {
                this.moveRight();
            } else {
                this.moveLeft();
            }
        } else {
            // In attack range
            this.ai.state = 'attacking';
            this.attack();
        }
    }
    
    setTarget(target) {
        this.ai.target = target;
    }
    
    die() {
        super.die();
        console.log(`Enemy ${this.type} defeated!`);
    }
    
    getDrops() {
        return {
            gold: this.goldDrop,
            xp: this.xpDrop
        };
    }
}
