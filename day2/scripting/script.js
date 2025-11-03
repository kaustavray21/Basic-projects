function ShowMessage() {
  alert("The javascript works");
}

// let a = 20;
// let b = 7;
// console.log("Value of A nd B : ", a, b);
// console.log("Value of A nd B : ", a, b);

// let name = "My name";
// let age = 42.67;
// let j = true;

// let _cob = 30;
// console.log(_cob, age, j);

// a = 25;
// b = 10;
// console.log("Arithmatic operation");
// console.log(a + b);
// console.log(a - b);
// console.log(a * b);
// console.log(a / b);
// console.log(a % b);

a = 3;
b = 2;
console.log(a ** b);

console.log("Assignment operators");
console.log((a += 2));
console.log((a -= 2));
console.log((a *= 2));
console.log((a /= 2));
console.log((a %= 2));
console.log((a **= 2));

console.log("Logical opearations");

let c = true;
let d = false;

// && -----> AND
// || -----> OR
// ! -----> NOT
console.log(c && d);

console.log(c || d);

console.log((c || d) && !(c && d));

if (12 >= 9 * 2) {
  console.log("If Block");
} else {
  console.log("Else Block");
}

for (let i = 0; i < 5; i++) {
  console.log(`This is the ${i} loop`);
}

let s = 7;
let guess = 1;
while (guess <= 10) {
  console.log(`This is ${guess} guess`);
  if (guess == s) {
    console.log("We guessed right");
    break;
  }
  guess++;
}
