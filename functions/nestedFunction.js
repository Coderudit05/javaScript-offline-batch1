// nestedFunction.js

function first() {
  console.log("first function");
  return "Returing this from the first function";
}

function second() {
  console.log("second function");
  return first();
}

let res = second();

console.log(res);

// function for deposite,withdraw,checkPin,changePin,showOptions,etc....

// first-call -> check pin -> showOptions -> acc. to input -> call fun...

// this function will display the entire dashboard what the user wants to do
function showDisplay() {}

function checkPin() {}
function checkBalance() {}
