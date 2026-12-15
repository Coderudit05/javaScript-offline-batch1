// Strings in JavaScript
// Strings -> U  d  i  t  N  a  m  d  e  v
// Index ->   0  1  2  3  4  5  6  7  8  9

// Ways to create strings
// Using double quotes

// let str = "Udit Namdev";

// Using single quotes
// let str1 = "Udit Namdev";
// Using backticks (template literals)

// let str2 = `Udit Namdev`;
// Using String constructor
// let str3 = new String("Udit Namdev");

// console.log(typeof str);
// console.log(typeof str1);
// console.log(typeof str2);
// console.log(typeof str3);

// ---------------------------------------------------------------

// Strings are Immutable in JavaScript

// console.log("");
// console.log(str);
// str[0] = "H";

// let x = "abc";
// x = x + "udit";
// console.log(x);

// String comparision

let str1 = "abc";
let str2 = "abc";

console.log(str1 == str2); // they are comparing on the basis of value
console.log(str1 === str2); // they are comparing on the basis of value

let str3 = new String("xyz");
// let str4 = new String("xyz");

let str4 = "xyz";

// console.log(str3 == str4);
console.log(str3 === str4);

// String Methods

// length property
