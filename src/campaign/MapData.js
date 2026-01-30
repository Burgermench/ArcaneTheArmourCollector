/**
 * Map Data
 * Contains level definitions and configurations
 */
class MapData {
    static levels = {
        1: {
            name: 'Tutorial Arena',
            difficulty: 'easy',
            background: 'grassland',
            music: 'tutorial_theme',
            platforms: [
                { x: 0, y: 600, width: 1280, height: 20 },
                { x: 300, y: 450, width: 200, height: 20 },
                { x: 700, y: 400, width: 200, height: 20 }
            ],
            spawnPoints: [
                { x: 100, y: 500 } // Player spawn
            ],
            enemies: [
                { type: 'basic', count: 2, x: 800, y: 500 }
            ]
        },
        2: {
            name: 'Forest Battle',
            difficulty: 'medium',
            background: 'forest',
            music: 'battle_theme',
            platforms: [
                { x: 0, y: 600, width: 2000, height: 20 },
                { x: 400, y: 450, width: 150, height: 20 },
                { x: 800, y: 350, width: 150, height: 20 },
                { x: 1200, y: 450, width: 150, height: 20 }
            ],
            spawnPoints: [
                { x: 100, y: 500 }
            ],
            enemies: [
                { type: 'basic', count: 3, x: 600, y: 500 },
                { type: 'fast', count: 2, x: 1000, y: 500 }
            ]
        },
        3: {
            name: 'Arena of Champions',
            difficulty: 'hard',
            background: 'arena',
            music: 'boss_theme',
            platforms: [
                { x: 0, y: 600, width: 1500, height: 20 },
                { x: 300, y: 400, width: 200, height: 20 },
                { x: 700, y: 300, width: 200, height: 20 },
                { x: 1100, y: 400, width: 200, height: 20 }
            ],
            spawnPoints: [
                { x: 100, y: 500 }
            ],
            enemies: [
                { type: 'basic', count: 2, x: 600, y: 500 },
                { type: 'tough', count: 2, x: 900, y: 500 },
                { type: 'fast', count: 3, x: 1200, y: 500 }
            ]
        }
    };
    
    static getLevel(levelId) {
        return this.levels[levelId] ? { ...this.levels[levelId] } : null;
    }
    
    static getAllLevels() {
        return Object.keys(this.levels).map(id => ({
            id: parseInt(id),
            name: this.levels[id].name,
            difficulty: this.levels[id].difficulty
        }));
    }
    
    static getLevelCount() {
        return Object.keys(this.levels).length;
    }
}
