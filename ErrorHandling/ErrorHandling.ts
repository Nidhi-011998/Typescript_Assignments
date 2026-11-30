let a = 10;
let b = 2;

try {
    let result = a / b;
    console.log(result);
}
catch (error) {
    console.log("Something went wrong");
}

try {
    let result = JSON.parse("{name: Nidhi}");
    console.log(result)
}
catch (error) {
    console.log("Error occurred:", error);
}