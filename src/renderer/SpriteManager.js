/**
 * Sprite Manager
 * Handles loading and managing sprites
 */
class SpriteManager {
    constructor() {
        this.sprites = new Map();
        this.loadingQueue = [];
        this.loaded = false;
    }
    
    loadSprite(name, path) {
        return new Promise((resolve, reject) => {
            const img = new Image();
            img.onload = () => {
                this.sprites.set(name, img);
                resolve(img);
            };
            img.onerror = reject;
            img.src = path;
        });
    }
    
    async loadMultipleSprites(spriteList) {
        const promises = spriteList.map(sprite => 
            this.loadSprite(sprite.name, sprite.path)
        );
        
        try {
            await Promise.all(promises);
            this.loaded = true;
            console.log('All sprites loaded');
        } catch (error) {
            console.error('Error loading sprites:', error);
        }
    }
    
    getSprite(name) {
        return this.sprites.get(name);
    }
    
    hasSprite(name) {
        return this.sprites.has(name);
    }
}
