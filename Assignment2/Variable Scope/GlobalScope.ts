//A variable declared outside a function can be accessed from different parts of the program.
let company: string = "HCL";

function displayCompany(): void {
    console.log(company);
}

displayCompany();