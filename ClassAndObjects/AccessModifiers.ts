class Login {

    public username: string;
    private password: string;

    constructor(username: string, password: string) {
        this.username = username;
        this.password = password;
    }

    public login(): void {
        if (this.password === "admin123") {
            console.log("Login Successful");
        } else {
            console.log("Invalid Password");
        }
    }
}

// Creating object
const user1 = new Login("Rahul", "admin123");

// Public property – accessible outside the class
console.log(user1.username);

// Public method – accessible outside the class
user1.login();

// Private property – cannot be accessed outside the class
// console.log(user1.password);