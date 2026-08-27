let celsius = 25;

let fahrenheit = celsius * 1.8 + 32;

console.log(celsius + "°C це " + fahrenheit + "°F");

let daysInMonth = 30;
let hoursInMonth = daysInMonth * 24;
let minutesInMonth = hoursInMonth * 60;

console.log(hoursInMonth);
console.log(minutesInMonth);

let health = 100;
let energy = 100;

health = health - 20;
energy = energy - 15;

console.log(health);
console.log(energy);

let totalPrice = 1000;
let discount = 0.1;

let discountedPrice = totalPrice * (1 - discount);

console.log(discountedPrice);

const floatNumber = 12.78;
const roundedDown = Math.floor(floatNumber);

console.log(roundedDown);

const floatString = "45.67";
const parsedFloat = Number.parseFloat(floatString);

console.log(parsedFloat);

const intString = "123";
const parsedInt = Number.parseInt(intString);

console.log(parsedInt);

const number = 16;
const sqrtNumber = Math.sqrt(number);

console.log(sqrtNumber);

const integer = 42;
const stringNumber = "256";

const convertedInt = Number.parseInt(stringNumber);
console.log(convertedInt);

const convertedString = integer.toString();
console.log(convertedString);
