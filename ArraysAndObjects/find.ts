// find() – Find a particular element
//find() returns the first element that satisfies the given condition.

const numbers: number[] = [10, 20, 30, 40];
const result = numbers.find(num => num === 30);
console.log(result);
/* 
Difference between filter and find:
- filter() returns an array of all matching elements.
- find() returns only the first matching element (or undefined).
 */