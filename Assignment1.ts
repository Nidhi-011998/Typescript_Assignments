//Createing the User interface.
interface User {
    name: string;
    email: string;
    age: number;
    password: string;
}

/* interface – Keyword used to create an interface.
User – Name of the interface.
name: string – Name must be text.
age: number – Age must be a number. */

//Two User objects
let user1: User = {
    name: "Nidhi",
    email: "nidhi@gmail.com",
     age: 28,
   // age: "28",
    password: "test123"
};

let user2: User = {
    name: "Neha",
    email: "neha@gmail.com",
    age: 25,
    password: "test456"
};

console.log("User Details:");
console.log(user1);
console.log(user2);

//Createing a Product type 
type Product = {
    productName: string;
    productId: number;
    price: number;
    availability: boolean;
};

//two Product objects
let product1: Product = {
    productName: "Laptop",
    productId: 101,
    price: 55000,
    availability: true
};

let product2: Product = {
    productName: "Mobile",
    productId: 102,
    price: 25000,
    availability: false
};

console.log("Product Details:");
console.log(product1);
console.log(product2);

//Creating TestStatus enum
enum TestStatus {
    Passed,
    Failed,
    Skipped
}

//Assigning an enum value
let testResult: TestStatus = TestStatus.Passed;

console.log("Test Result:");
console.log(testResult);