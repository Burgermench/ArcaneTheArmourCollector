/**
 * Inventory
 * Manages player inventory
 */
class Inventory {
    constructor(maxSize = 20) {
        this.items = [];
        this.maxSize = maxSize;
    }
    
    addItem(item) {
        if (this.items.length < this.maxSize) {
            this.items.push(item);
            return true;
        }
        return false;
    }
    
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            return this.items.splice(index, 1)[0];
        }
        return null;
    }
    
    getItem(index) {
        return this.items[index] || null;
    }
    
    hasItem(itemId) {
        return this.items.some(item => item.id === itemId);
    }
    
    findItem(itemId) {
        return this.items.find(item => item.id === itemId);
    }
    
    getItemsByType(type) {
        return this.items.filter(item => item.type === type);
    }
    
    isFull() {
        return this.items.length >= this.maxSize;
    }
    
    clear() {
        this.items = [];
    }
    
    getCount() {
        return this.items.length;
    }
}
