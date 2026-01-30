/**
 * State Manager
 * Manages game states (menu, playing, paused, shop, etc.)
 */
class StateManager {
    constructor() {
        this.currentState = 'LOADING';
        this.previousState = null;
        this.states = {
            LOADING: 'LOADING',
            MAIN_MENU: 'MAIN_MENU',
            PLAYING: 'PLAYING',
            PAUSED: 'PAUSED',
            SHOP: 'SHOP',
            CAMPAIGN_SELECT: 'CAMPAIGN_SELECT',
            GAME_OVER: 'GAME_OVER',
            VICTORY: 'VICTORY'
        };
    }
    
    changeState(newState) {
        if (this.states[newState]) {
            this.previousState = this.currentState;
            this.currentState = newState;
            console.log(`State changed: ${this.previousState} -> ${this.currentState}`);
        } else {
            console.error(`Invalid state: ${newState}`);
        }
    }
    
    getCurrentState() {
        return this.currentState;
    }
    
    getPreviousState() {
        return this.previousState;
    }
    
    isState(stateName) {
        return this.currentState === stateName;
    }
}
