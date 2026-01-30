/**
 * Camera
 * Handles camera positioning and following
 */
class Camera {
    constructor(viewportWidth, viewportHeight) {
        this.x = 0;
        this.y = 0;
        this.viewportWidth = viewportWidth;
        this.viewportHeight = viewportHeight;
        
        // Camera settings
        this.smoothing = 0.1;
        this.targetX = 0;
        this.targetY = 0;
    }
    
    follow(target) {
        // Calculate target position (center on target)
        this.targetX = target.x - this.viewportWidth / 2 + target.width / 2;
        this.targetY = target.y - this.viewportHeight / 2 + target.height / 2;
        
        // Smooth camera movement
        this.x += (this.targetX - this.x) * this.smoothing;
        this.y += (this.targetY - this.y) * this.smoothing;
        
        // Clamp camera to level bounds (if needed)
        // this.x = Math.max(0, Math.min(this.x, levelWidth - this.viewportWidth));
        // this.y = Math.max(0, Math.min(this.y, levelHeight - this.viewportHeight));
    }
    
    setPosition(x, y) {
        this.x = x;
        this.y = y;
        this.targetX = x;
        this.targetY = y;
    }
}
