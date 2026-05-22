// Define Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;

  start(): void;
}

// Implement Car class
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// Create instance
const myCar = new Car("Toyota", "Corolla", 2022);

// Call method
myCar.start();