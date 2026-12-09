//objects

var customer = {
    firstName: "John",
    lastName: "Smith",
    cars: ["Volvo", "BMW", "Toyota"]
}
// Dot notation
customer.firstName = "Mike";
// Bracket notation
customer['lastName'] = "Silver"
console.log(`${customer.firstName} ${customer.lastName}`);

//arrays
var car = ["Volvo", "BMW", "Toyota"];
car[1] = "Tesla";
console.log(car[1]);
console.log(customer.cars[0]);