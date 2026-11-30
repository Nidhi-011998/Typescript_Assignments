
class Vehicle {

    brand: string;
    speed: number;

    constructor(brand: string, speed: number) {
        this.brand = brand;
        this.speed = speed;
    }

    start(): void {
        console.log(this.brand, "vehicle has started.");
    }
}

// Child class
class Car extends Vehicle {

    numberOfDoors: number;

    constructor(brand: string, speed: number, numberOfDoors: number) {

        // Calling parent constructor
        super(brand, speed);
        this.numberOfDoors = numberOfDoors;
    }

    displayCarDetails(): void {
        console.log("Brand:", this.brand);
        console.log("Speed:", this.speed);
        console.log("Number of Doors:", this.numberOfDoors);
    }
}

// Creating Car object
const car1 = new Car("Toyota", 120, 4);

// Calling inherited method
car1.start();

// Calling child class method
car1.displayCarDetails();