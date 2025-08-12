abstract class Vehicle {
    protected name: string;

    constructor(name: string) {
        this.name = name;
    }

    public getName(): string {
        return this.name;
    }

    abstract calculateSpeed(): number;
}

class Car extends Vehicle {
    private maxSpeed: number;

    constructor(name: string, maxSpeed: number) {
        super(name);
        this.maxSpeed = maxSpeed;
    }

    public calculateSpeed(): number {
        return this.maxSpeed; 
    }
}

class Bicycle extends Vehicle {
    private pedalPower: number;

    constructor(name: string, pedalPower: number) {
        super(name);
        this.pedalPower = pedalPower;
    }

    public calculateSpeed(): number {
        return this.pedalPower * 2; 
    }
}

const car = new Car("Toyota", 200);
const bicycle = new Bicycle("Mountain Bike", 15);

console.log(`${car.getName()} speed: ${car.calculateSpeed()} km/h`);
console.log(`${bicycle.getName()} speed: ${bicycle.calculateSpeed()} km/h`);