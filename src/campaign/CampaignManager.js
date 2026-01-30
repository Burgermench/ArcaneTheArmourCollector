/**
 * Campaign Manager
 * Handles campaign progression and level selection
 */
class CampaignManager {
    constructor() {
        this.currentLevel = 0;
        this.unlockedLevels = [1]; // Start with level 1 unlocked
        this.levelManager = new LevelManager();
    }
    
    loadLevel(levelId) {
        console.log(`Loading level ${levelId}`);
        this.currentLevel = levelId;
        return this.levelManager.createLevel(levelId);
    }
    
    completeLevel(levelId) {
        console.log(`Level ${levelId} completed!`);
        
        // Unlock next level
        const nextLevel = levelId + 1;
        if (!this.unlockedLevels.includes(nextLevel)) {
            this.unlockedLevels.push(nextLevel);
            console.log(`Level ${nextLevel} unlocked!`);
        }
    }
    
    isLevelUnlocked(levelId) {
        return this.unlockedLevels.includes(levelId);
    }
    
    getCurrentLevel() {
        return this.currentLevel;
    }
    
    getUnlockedLevels() {
        return [...this.unlockedLevels];
    }
}
