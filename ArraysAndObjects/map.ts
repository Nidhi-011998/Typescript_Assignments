// map() is used to modify each element in an array and return a new array.
// map() returns a new array with modified values.

const numbers: number[] = [10, 20, 30, 40];
const result = numbers.map(num => num * 2);
console.log(result);
// [ 20, 40, 60, 80 ]