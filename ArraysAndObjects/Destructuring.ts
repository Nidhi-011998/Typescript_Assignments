//Destructuring allows you to extract values from arrays or objects and store them in variables.
const employee = {
    name: "Rahul",
    age: 25,
    role: "Tester"
};

const { name, age, role } = employee;

console.log(name);
console.log(age);
console.log(role);