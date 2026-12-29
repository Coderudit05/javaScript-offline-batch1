// length property

let str = "     Udit Namdev       ";
/*

str     U  d  i  t  N  a  m  d  e  v
index > 0  1  2  3  4  5  6  8  8  9

(-)ve >                      -3 -2  -1
*/

// length :

// console.log(str.length);

// accessing the string at the specefic index
// console.log(str[str.length]);
// console.log(str[-1]);
// console.log(str.at(0));
// console.log(str.at(-10));

// console.log(str.toUpperCase());
// console.log(str);

// console.log(str.toLocaleLowerCase());

// Trim()

// let newStr = str.trim();
// console.log(newStr);
// console.log(newStr.length);

// console.log(str.trim().toUpperCase()); // concept of method chaining
// console.log(str.toLocaleLowerCase());

// includes()

const text = "JavaScript is awesome";

// console.log(text.includes("awesome")); // true
// console.log(text.includes("Awesome".toLowerCase())); // false (case-sensitive)
// console.log(text.includes("Java", 0)); // false (starts searching at position 5)

// console.log(str.toLowerCase().includes("u"));

// startsWith()

// endsWith()

// indexOf()

// lastIndexOf()

// Searching the Item from the string

let productName = "    One plus buds 2030    ".trim();

let searchItem = "b uds";
// console.log(productName.includes(searchItem));

// Extracting the elements

// slice()

let str3 = "sharma computer academy";
console.log(str3.slice(5));
console.log(str3.slice(5, 15));
console.log(str3.slice(-10));

// substring()

// slice vs substring

// replace()

// repalceAll()

// split()

// join

// padStart()

// padEnd()

// String Comparision

let str1 = "Udit";
let str2 = "udit";

// localCompare()

// Method Chaining

// Write a program to check the email is valid or not?

// check before @ have something or not
// It must contain only one '@'
// Domail name must contain a dot '.'
// Email cannot ends with dot '.'
// Email is verified
