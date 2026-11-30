
import { LoginPage } from "./LoginPage.js";

// Create LoginPage object

const loginPage = new LoginPage("admin", "admin123");

// Navigate and perform login

loginPage.login();

// Get page title

console.log("Page Title:", loginPage.getPageTitle());