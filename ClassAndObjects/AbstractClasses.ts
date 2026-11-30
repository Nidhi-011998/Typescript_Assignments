// Abstract parent class
abstract class Authentication { //Creating an abstract class 

    abstract login(username: string, password: string): void; // Declaring an abstract method no implementation

    logout(): void {  //normal method
        console.log("User logged out successfully");
    }
}

// Child class
class EmployeeLogin extends Authentication {

    login(username: string, password: string): void {

        if (username === "Rahul" && password === "12345") {
            console.log("Login successful");
        } else {
            console.log("Invalid username or password");
        }
    }
}

// Creating an object
const employee = new EmployeeLogin();

// Calling methods
employee.login("Rahul", "12345");
employee.logout();