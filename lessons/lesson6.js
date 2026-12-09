//Conditional Statements

//if (condition) {
    //execute some code here
//} else {
    //execute some code here

//If hour is between 6am and 12pm: Good morning
//If hour is between 12pm and 6pm: Good afternoon
//Otherwise: Good evening

var hour = 17;

if (hour >= 6 && hour < 12) {
    console.log('Good morning');
} else if (hour >= 12 && hour < 18) {
    console.log('Good afternoon');
} else {
    console.log('Good evening');
}


var ageIsMoreThan18 = false;
var isUSCitizen = true;

if (ageIsMoreThan18 && isUSCitizen) {
    console.log('This customer is eligible for driving license');
} else {
    console.log('This customer is NOT eligible for driving license');
}