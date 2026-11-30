
import { BasePage } from "./BasePage.js";

export class LoginPage extends BasePage {

    username: string;
    password: string;

    constructor(username: string, password: string) {

        super();  //Calls the parent class constructor

        this.username = username;
        this.password = password;

        this.pageTitle = "Login Page";
    }

    login(): void {

        this.navigateTo("https://example.com/login");

        console.log("Username:", this.username);
        console.log("Password entered successfully");

        console.log("Login successful!");
    }

}
