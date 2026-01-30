/**
 * Renderer
 * Handles all rendering to the canvas
 */
class Renderer {
    constructor(ctx, width, height) {
        this.ctx = ctx;
        this.width = width;
        this.height = height;
        this.camera = new Camera(width, height);
        this.spriteManager = new SpriteManager();
    }
    
    render(level, player) {
        // Clear canvas
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        // Update camera to follow player
        if (player) {
            this.camera.follow(player);
        }
        
        // Apply camera transform
        this.ctx.save();
        this.ctx.translate(-this.camera.x, -this.camera.y);
        
        // Render background
        this.renderBackground();
        
        // Render level
        if (level) {
            this.renderLevel(level);
        }
        
        // Render player
        if (player) {
            this.renderCharacter(player);
        }
        
        // Render enemies
        if (level && level.enemies) {
            level.enemies.forEach(enemy => {
                this.renderCharacter(enemy);
            });
        }
        
        this.ctx.restore();
        
        // Render HUD (not affected by camera)
        this.renderHUD(player);
    }
    
    renderBackground() {
        // Simple gradient background
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.height);
        gradient.addColorStop(0, '#87CEEB');
        gradient.addColorStop(1, '#E0F6FF');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(this.camera.x, this.camera.y, this.width, this.height);
    }
    
    renderLevel(level) {
        // Render ground
        this.ctx.fillStyle = '#8B4513';
        this.ctx.fillRect(this.camera.x, 600, this.width, 200);
        
        // Render platforms
        if (level.platforms) {
            this.ctx.fillStyle = '#654321';
            level.platforms.forEach(platform => {
                this.ctx.fillRect(platform.x, platform.y, platform.width, platform.height);
            });
        }
    }
    
    renderCharacter(character) {
        // Simple placeholder rendering
        this.ctx.save();
        
        // Render body
        this.ctx.fillStyle = character instanceof Player ? '#3498db' : '#e74c3c';
        this.ctx.fillRect(character.x, character.y, character.width, character.height);
        
        // Render health bar
        this.renderHealthBar(character);
        
        this.ctx.restore();
    }
    
    renderHealthBar(character) {
        const barWidth = character.width;
        const barHeight = 5;
        const healthPercentage = character.health / character.maxHealth;
        
        // Background
        this.ctx.fillStyle = '#333';
        this.ctx.fillRect(character.x, character.y - 10, barWidth, barHeight);
        
        // Health fill
        this.ctx.fillStyle = healthPercentage > 0.5 ? '#2ecc71' : healthPercentage > 0.25 ? '#f39c12' : '#e74c3c';
        this.ctx.fillRect(character.x, character.y - 10, barWidth * healthPercentage, barHeight);
    }
    
    renderHUD(player) {
        if (!player) return;
        
        this.ctx.fillStyle = 'white';
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Health: ${player.health}/${player.maxHealth}`, 10, 30);
        this.ctx.fillText(`Gold: ${player.gold}`, 10, 60);
        this.ctx.fillText(`Level: ${player.level}`, 10, 90);
        this.ctx.fillText(`XP: ${player.experience}/${player.getXPForNextLevel()}`, 10, 120);
    }
}
