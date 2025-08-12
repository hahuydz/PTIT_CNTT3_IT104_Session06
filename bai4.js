"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Circle {
    r;
    constructor(r) {
        this.r = r;
    }
    area = () => Math.PI * this.r ** 2;
    perimeter = () => 2 * Math.PI * this.r;
}
class Rectangle {
    w;
    h;
    constructor(w, h) {
        this.w = w;
        this.h = h;
    }
    area = () => this.w * this.h;
    perimeter = () => 2 * (this.w + this.h);
}
// Test
console.log(new Circle(5).area(), new Circle(5).perimeter());
console.log(new Rectangle(4, 6).area(), new Rectangle(4, 6).perimeter());
//# sourceMappingURL=bai4.js.map