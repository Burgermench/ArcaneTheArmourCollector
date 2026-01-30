/**
 * Base Character class
 * All player and enemy characters extend from this
 */
class Character {
    constructor(x, y, config = {}) {
        this.x = x;
        this.y = y;
        this.width = config.width || 50;
        this.height = config.height || 80;
        
        // Stats
        this.health = config.health || 100;
        this.maxHealth = config.maxHealth || 100;
        this.speed = config.speed || 5;
        this.jumpForce = config.jumpForce || -12;
        
        // Physics properties
        this.physics = {
            velocityX: 0,
            velocityY: 0,
            grounded: false
        };
        
        // Limb physics system
        this.limbPhysics = new LimbPhysics(this);
        
        // Combat
        this.damage = config.damage || 10;
        this.attackCooldown = 0;
        this.attackSpeed = config.attackSpeed || 0.5; // attacks per second
        
        // Equipment
        this.equipment = {
            weapon: null,
            armor: null,
            helmet: null,
            boots: null
        };
        
        // Animation state
        this.state = 'idle';
        this.facing = 'right';
        
        // Hitbox
        this.hitbox = {
            width: this.width,
            height: this.height
        };
    }
    
    update(deltaTime) {
        // Update limb physics
        this.limbPhysics.update(deltaTime);
        
        // Update attack cooldown
        if (this.attackCooldown > 0) {
            this.attackCooldown -= deltaTime;
        }
        
        // Update state based on physics
        this.updateState();
    }
    
    updateState() {
        if (!this.physics.grounded) {
            this.state = 'jumping';
        } else if (Math.abs(this.physics.velocityX) > 0.5) {
            this.state = 'running';
        } else {
            this.state = 'idle';
        }
    }
    
    moveLeft() {
        this.physics.velocityX = -this.speed;
        this.facing = 'left';
    }
    
    moveRight() {
        this.physics.velocityX = this.speed;
        this.facing = 'right';
    }
    
    jump() {
        if (this.physics.grounded) {
            this.physics.velocityY = this.jumpForce;
            this.physics.grounded = false;
        }
    }
    
    attack() {
        if (this.attackCooldown <= 0) {
            this.state = 'attacking';
            this.attackCooldown = 1 / this.attackSpeed;
            return true;
        }
        return false;
    }
    
    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.health = 0;
            this.die();
        }
    }
    
    heal(amount) {
        this.health = Math.min(this.health + amount, this.maxHealth);
    }
    
    die() {
        this.state = 'dead';
        console.log('Character died');
    }
    
    equipItem(item, slot) {
        if (this.equipment[slot] !== undefined) {
            this.equipment[slot] = item;
            this.applyItemStats(item);
        }
    }
    
    applyItemStats(item) {
        // Apply item bonuses to character stats
        if (item.healthBonus) this.maxHealth += item.healthBonus;
        if (item.speedBonus) this.speed += item.speedBonus;
        if (item.damageBonus) this.damage += item.damageBonus;
    }
}
