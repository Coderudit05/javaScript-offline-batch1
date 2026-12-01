// Hoisting in JavaScript

// greet();
// console.log(x);
// console.log(greet);

// var x = 10;
// function greet() {
//   console.log("hello Udit Namdev");
// }
// note : before code start executing memory is allocated for all these function & variables etc... so
// all the function declaration will come above even if we call them before it's declaration
// js only host declaration not initilazatio,the variable will be undefined until the line where it is initialized is reached

// hoisting with let & var

greet();
console.log(x);
console.log(greet);

let x = 10;
function greet() {
  console.log("hello Udit Namdev");
}

// note : function expression & class expression are not the hoisted
