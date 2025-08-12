"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    move() {
        console.log("The animal moves forward.");
    }
}
class Dog extends Animal {
    makeSound() {
        console.log("Woof! Woof!");
    }
}
class Cat extends Animal {
    makeSound() {
        console.log("Meow~");
    }
}
const dog = new Dog();
dog.makeSound(); // "Woof! Woof!"
dog.move(); // "The animal moves forward."
const cat = new Cat();
cat.makeSound(); // "Meow~"
cat.move(); // "The animal moves forward."
//# sourceMappingURL=bai3.js.map