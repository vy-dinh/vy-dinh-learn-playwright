// Logical "AND" (&&) operator
//console.log(true && false); //all values have to be TRUE for expression to be TRUE

// Logical "OR"
//console.log(true || false); //only one value has to be TRUE for expression to be TRUE 

var ageIsMoreThan18 = true;
var isUSCitizen = false;

var eligibilityForDrivingLicense = ageIsMoreThan18 || isUSCitizen;
console.log('This customer is eligible for driving license: ' + eligibilityForDrivingLicense);

//Logical "NOT" operator
//console.log(!true);
console.log(6 !== 10);