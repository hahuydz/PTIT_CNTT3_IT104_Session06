abstract class Shape {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    public getName(): string {
        return this.name;
    }

    abstract getSize(): void;
}

class Rectangle extends Shape {
    private width: number;
    private height: number;

    constructor(name: string, width: number, height: number) {
        super(name);
        this.width = width;
        this.height = height;
    }

    public getSize(): void {
        console.log(`Size of ${this.name}: width = ${this.width}, height = ${this.height}`);
    }
}

const rectangle = new Rectangle("MyRectangle", 10, 20);
console.log(`Name: ${rectangle.getName()}`);
rectangle.getSize();