// Declarative function
function helloOne() {
    console.log("Hello one!");
}
helloOne();

// Anonymous function
var helloTwo = function() {
    console.log("Hello two!");
};
helloTwo();

//ES6 function synctax or arrow function
var helloThree = () => {
    console.log("Hello three!");
};
helloThree();

//Function with aguments
function printName(name, lastName) {
    console.log("Hello " + name + " " + lastName);
}
printName("Alice", "Smith");
printName("Bob", "Johnson");

//function with return value
function multiplyByTwo(num) {
    var result = num * 2;
    return result; 
}
var myResult = multiplyByTwo(20); // returns 10
console.log(myResult); // outputs: 10

//import function from another file
import { printAge } from '../helpers/printHelper.js';
printAge(5);

//import everything from another file
import * as printHelper from '../helpers/printHelper.js';
printHelper.printAge(10);