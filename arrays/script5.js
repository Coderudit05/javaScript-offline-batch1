// applying loops on the array

const arr = [10, 70, 30, 50, 20, 560];
console.log(arr);

for (let i = arr.length - 1; i >= 0; i--) {
  console.log(arr[i]);
}

// using the while loop
let index = 0;

while (index < arr.length) {
  console.log(arr[index++]);
}
