// for in loop in array

let arr = [10, 20, 60, 70, undefined, , , null, , , , , 90];

console.log(arr);

for (let i = 0; i < arr.length; i++) {
  console.log(arr[i], typeof arr[i]);
}

for (const idx in arr) {
  console.log(idx, arr[idx]);
}
