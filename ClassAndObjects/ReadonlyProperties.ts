class Mobile {

    readonly imeiNumber: number;
    ownerName: string;

    constructor(imeiNumber: number, ownerName: string) {
        this.imeiNumber = imeiNumber;
        this.ownerName = ownerName;
    }

    displayDetails(): void {
        console.log("IMEI Number:", this.imeiNumber);
        console.log("Owner Name:", this.ownerName);
    }
}

// Creating an object
const mobile1 = new Mobile(123456, "Rahul");

// Display details
mobile1.displayDetails();

// Changing owner name
mobile1.ownerName = "Priya";
//mobile1.imeiNumber= 876543; // declared as readonly
// Display updated details
mobile1.displayDetails();