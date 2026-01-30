/**
 * Level Manager
 * Creates and manages game levels
 */
class LevelManager {
    constructor() {
        this.levels = new Map();
    }
    
    createLevel(levelId) {
        const levelData = MapData.getLevel(levelId);
        
        if (!levelData) {
            console.error(`Level ${levelId} not found`);
            return null;
        }
        
        const level = {
            id: levelId,
            name: levelData.name,
            difficulty: levelData.difficulty,
            platforms: levelData.platforms || [],
            spawnPoints: levelData.spawnPoints || [],
            enemies: [],
            background: levelData.background,
            music: levelData.music
        };
        
        // Spawn enemies
        if (levelData.enemies) {
            level.enemies = this.spawnEnemies(levelData.enemies);
        }
        
        level.update = function(deltaTime) {
            // Update level-specific logic
            this.enemies = this.enemies.filter(enemy => enemy.health > 0);
        };
        
        this.levels.set(levelId, level);
        return level;
    }
    
    spawnEnemies(enemyData) {
        const enemies = [];
        
        enemyData.forEach(data => {
            for (let i = 0; i < data.count; i++) {
                const x = data.x + (i * 100); // Space them out
                const y = data.y;
                const enemy = new Enemy(x, y, data.type);
                enemies.push(enemy);
            }
        });
        
        return enemies;
    }
    
    getLevel(levelId) {
        return this.levels.get(levelId);
    }
}
