/**
 * Physics Engine
 * Handles basic physics calculations and updates
 */
class PhysicsEngine {
    constructor(config) {
        this.gravity = config.gravity || 0.5;
        this.friction = config.friction || 0.8;
    }
    
    update(deltaTime, entities) {
        // Apply physics to all entities
        entities.forEach(entity => {
            if (entity.physics) {
                this.applyGravity(entity);
                this.applyFriction(entity);
                this.updatePosition(entity, deltaTime);
                this.checkBoundaries(entity);
            }
        });
        
        // Check collisions between entities
        this.checkCollisions(entities);
    }
    
    applyGravity(entity) {
        if (!entity.physics.grounded) {
            entity.physics.velocityY += this.gravity;
        }
    }
    
    applyFriction(entity) {
        if (entity.physics.grounded) {
            entity.physics.velocityX *= this.friction;
        }
    }
    
    updatePosition(entity, deltaTime) {
        entity.x += entity.physics.velocityX * deltaTime * 60;
        entity.y += entity.physics.velocityY * deltaTime * 60;
    }
    
    checkBoundaries(entity) {
        // Ground collision (temporary - should use level geometry)
        if (entity.y > 600) {
            entity.y = 600;
            entity.physics.velocityY = 0;
            entity.physics.grounded = true;
        } else {
            entity.physics.grounded = false;
        }
    }
    
    checkCollisions(entities) {
        for (let i = 0; i < entities.length; i++) {
            for (let j = i + 1; j < entities.length; j++) {
                const entityA = entities[i];
                const entityB = entities[j];
                
                if (this.isColliding(entityA, entityB)) {
                    this.resolveCollision(entityA, entityB);
                }
            }
        }
    }
    
    isColliding(entityA, entityB) {
        // Simple AABB collision detection
        if (!entityA.hitbox || !entityB.hitbox) return false;
        
        return entityA.x < entityB.x + entityB.hitbox.width &&
               entityA.x + entityA.hitbox.width > entityB.x &&
               entityA.y < entityB.y + entityB.hitbox.height &&
               entityA.y + entityA.hitbox.height > entityB.y;
    }
    
    resolveCollision(entityA, entityB) {
        // Basic collision response
        console.log('Collision detected');
        // Implement collision resolution logic here
    }
}
