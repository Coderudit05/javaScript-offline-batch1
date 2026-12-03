// 4 Ways to write the functions

/*
1) without parameter without return value
2) with parameter without return value
3) with paremeter with return value
4) without parameter with return value
*/

// 1) without parameter without return value

function sum() {
  console.log("without parameter without return value");
}

sum();

// 2) with parameter without return value

function multiply(a, b) {
  console.log(`The multiplication of num ${a} & num ${b} is ${a * b}`);
}

// multiply();

multiply(10, 20);

// 3) with paremeter with return value

function getDiv(nu, de) {
  return console.log(`the ans of expresson ${nu}/${de} is ${nu / de}`);
  //   console.log("hello");
}
// const ans = getDiv(20, 10);
// console.log(getDiv());
console.log(getDiv(120, 60));
// console.log(getDiv(20, 70));

// 4) without parater with return value

// .... Task for the students

// Function Expressions in JavaScript

let mul = function giveValue(x, y) {
  return x * y;
};

// console.log(mul(10, 20));

let mod = function (a, b) {
  return a % b;
};

console.log(mod(10, 5));
