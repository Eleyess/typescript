"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Implement Car class
class Car {
    make;
    model;
    year;
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    start() {
        console.log("Car engine started");
    }
}
// Create instance
const myCar = new Car("Toyota", "Corolla", 2022);
// Call method
myCar.start();
//# sourceMappingURL=index.js.map