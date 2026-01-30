/**
 * Collision Detection and Response
 * Handles various collision detection methods
 */
class Collision {
    // AABB (Axis-Aligned Bounding Box) collision
    static AABB(rectA, rectB) {
        return rectA.x < rectB.x + rectB.width &&
               rectA.x + rectA.width > rectB.x &&
               rectA.y < rectB.y + rectB.height &&
               rectA.y + rectA.height > rectB.y;
    }
    
    // Circle collision
    static Circle(circleA, circleB) {
        const dx = circleA.x - circleB.x;
        const dy = circleA.y - circleB.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < circleA.radius + circleB.radius;
    }
    
    // Point-in-rectangle collision
    static PointInRect(point, rect) {
        return point.x >= rect.x &&
               point.x <= rect.x + rect.width &&
               point.y >= rect.y &&
               point.y <= rect.y + rect.height;
    }
    
    // Line-line intersection
    static LineIntersection(line1, line2) {
        const x1 = line1.x1, y1 = line1.y1, x2 = line1.x2, y2 = line1.y2;
        const x3 = line2.x1, y3 = line2.y1, x4 = line2.x2, y4 = line2.y2;
        
        const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
        if (denom === 0) return null;
        
        const t = ((x1 - x3) * (y3 - y4) - (y1 - y3) * (x3 - x4)) / denom;
        const u = -((x1 - x2) * (y1 - y3) - (y1 - y2) * (x1 - x3)) / denom;
        
        if (t >= 0 && t <= 1 && u >= 0 && u <= 1) {
            return {
                x: x1 + t * (x2 - x1),
                y: y1 + t * (y2 - y1)
            };
        }
        
        return null;
    }
    
    // Get collision normal
    static getCollisionNormal(entityA, entityB) {
        const dx = (entityA.x + entityA.width / 2) - (entityB.x + entityB.width / 2);
        const dy = (entityA.y + entityA.height / 2) - (entityB.y + entityB.height / 2);
        const length = Math.sqrt(dx * dx + dy * dy);
        
        if (length === 0) return { x: 0, y: -1 };
        
        return {
            x: dx / length,
            y: dy / length
        };
    }
}
