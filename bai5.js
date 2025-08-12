"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    speed = 0;
    speedUp(amount) {
        this.speed += amount;
        console.log(`Tăng tốc: ${this.speed} km/h`);
    }
    slowDown(amount) {
        this.speed = Math.max(0, this.speed - amount);
        console.log(`Giảm tốc: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dừng xe: ${this.speed} km/h`);
    }
}
// Test
const car = new Vehicle();
car.speedUp(50);
car.slowDown(20);
car.stop();
//# sourceMappingURL=bai5.js.map