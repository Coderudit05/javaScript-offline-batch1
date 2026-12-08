// Function Scope in JavaScript

// types of score -> global ,block,functional scope

// let x = 10; // this is your global variable

// function getValue() {
//   let x = 20;
//   console.log(x);
// }

// getValue();

/*
y = 25;
console.log(y);
function getValue() {
  "use strict";
  x = 20;
  console.log(x);
}

getValue();
console.log(x);
*/

// functional scope

let x = 20;
function getValue() {
  var y = 20;

  if (true) {
    var z = 780;
    console.log(z);
  }

  console.log(z);
}

getValue();
