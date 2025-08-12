interface Geometry {
    calculateArea(): number;
    calculatePerimeter(): number;
}

class Circle implements Geometry {
    private radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }

    public calculateArea(): number {
        return Math.PI * this.radius * this.radius;
    }

    public calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }
}

class Rectangle1 implements Geometry {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public calculateArea(): number {
        return this.width * this.height;
    }

    public calculatePerimeter(): number {
        return 2 * (this.width + this.height);
    }
}

const circle = new Circle(5);
const rectangle1 = new Rectangle1(4, 6);

console.log(`Hình tròn (bán kính = 5):`);
console.log(`Diện tích: ${circle.calculateArea().toFixed(2)}`);
console.log(`Chu vi: ${circle.calculatePerimeter().toFixed(2)}`);

console.log(`\nHình chữ nhật (width = 4, height = 6):`);
console.log(`Diện tích: ${rectangle1.calculateArea()}`);
console.log(`Chu vi: ${rectangle1.calculatePerimeter()}`);