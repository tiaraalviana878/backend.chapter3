//Tiara Alviana 535220240//

if (Math.PI + 1 == 3 || Math.PI + 1 == 4) {
  console.log("Error!");
}

let n = 5;
let upperBound = 10;
let lowerBound = 0;

let result = 0;

if (n > upperBound || n < lowerBound) {
  result = upperBound + lowerBound;
} else if (n < (upperBound + lowerBound) / 2) {
  result = lowerBound;
} else {
  result = upperBound;
}

const obj = { a: 1, b: 2, c: 3 };

for (const key in obj) {
  console.log(obj[key]);
}

const iterable = [10, 20, 30];

for (const value of iterable) {
  console.log(value);
}

const fooObj = {};
console.log(fooObj.bar);