/**
 * Input Manager
 * Handles keyboard and mouse input
 */
class InputManager {
    constructor() {
        this.keys = {};
        this.mouse = {
            x: 0,
            y: 0,
            pressed: false
        };
        
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Keyboard events
        window.addEventListener('keydown', (e) => {
            this.keys[e.code] = true;
            
            // Prevent default for game keys
            if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
                e.preventDefault();
            }
        });
        
        window.addEventListener('keyup', (e) => {
            this.keys[e.code] = false;
        });
        
        // Mouse events
        window.addEventListener('mousemove', (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });
        
        window.addEventListener('mousedown', (e) => {
            this.mouse.pressed = true;
        });
        
        window.addEventListener('mouseup', (e) => {
            this.mouse.pressed = false;
        });
    }
    
    isKeyPressed(keyCode) {
        return this.keys[keyCode] === true;
    }
    
    isMousePressed() {
        return this.mouse.pressed;
    }
    
    getMousePosition() {
        return { x: this.mouse.x, y: this.mouse.y };
    }
    
    // Common key mappings
    isMovingLeft() {
        return this.isKeyPressed('ArrowLeft') || this.isKeyPressed('KeyA');
    }
    
    isMovingRight() {
        return this.isKeyPressed('ArrowRight') || this.isKeyPressed('KeyD');
    }
    
    isJumping() {
        return this.isKeyPressed('Space') || this.isKeyPressed('ArrowUp') || this.isKeyPressed('KeyW');
    }
    
    isAttacking() {
        return this.isKeyPressed('KeyZ') || this.isKeyPressed('KeyJ') || this.mouse.pressed;
    }
    
    update() {
        // Update input state if needed
    }
}
