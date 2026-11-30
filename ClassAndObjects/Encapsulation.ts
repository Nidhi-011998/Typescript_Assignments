class Login {

    private password: string;

    constructor(password: string) {
        this.password = password;
    }

    public login(enteredPassword: string): void {
        if (this.password === enteredPassword) {
            console.log("Login Successful");
        } else {
            console.log("Invalid Password");
        }
    }
}

const user1 = new Login("admin123");

user1.login("admin123");
user1.login("wrong123");

// Cannot access password directly
// console.log(user1.password);