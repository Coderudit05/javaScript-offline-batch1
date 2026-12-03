function getMul(a, b, ...numbers) {
  //   return `The multiplication of num ${a} & num ${b} is ${a * b} & other remaining numbers are ${remaining}`;
  //   console.log(numbers);

  console.log(`first number is ${a} & second number is ${b}`);

  console.log("Remaing numbers are : ");
  for (const number of numbers) {
    console.log(number);
  }
}

// console.log(getMul(4, 5, 1, 5, 6, 77, 8, 9, 2, 3, 4, 5));
getMul(4, 5, 1, 5, 6, 77, 8, 9, 2, 3, 4, 5);

// for of loop in javaScript -> you can iterate on any iteratable object
// for in loop in javaScript -> normal object -> where key & value

yogesh = {
  name: "Udit",
  add: "abcd",
  age: 80,
};

console.log(yogesh.name);

// for (key in obj) {
//   console.log(key.name);
// }

for (chabi in yogesh) {
  console.log(chabi, yogesh[chabi]);
}
