//Loops

// for (statement1; statement2; statement3) {
//     // code block to be executed
// }

// for loop (for i loop)
for (let i = 0; i < 5; i++) {
    console.log('Hello World ' + i);
}

var cars = ["Volvo", "BMW", "Toyota"];
// for...of loop
for (let car of cars) {
    console.log(car);
    if (car === "BMW") {
        break;
    }
}

//ES6 syntax for each loop
cars.forEach(car => console.log(car));
