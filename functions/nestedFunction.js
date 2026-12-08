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
