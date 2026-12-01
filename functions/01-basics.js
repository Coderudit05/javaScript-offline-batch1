// What are functions : They are block of code which are used to perform the specefic task.
// We create the body inside the functions but this body is executed only when we call it
// It is basically used to optimized my code & to increase the code reusability

console.log("Hello I am writing this before function creation");

// function greet() {
//   console.log("I am inside the function");
// }

function withdraw() {
  console.log("this is used for withdraw money");
}
function checkBalance() {
  console.log("this is used for check balance");
}

function depositeMoney() {
  console.log("this is used for deposite money");
}

console.log("hello I am writing this after the function creation");

withdraw();
checkBalance();
depositeMoney();
