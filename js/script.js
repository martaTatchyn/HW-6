let number = 0;

while (number < 10) {
  number += 1;
  console.log(number);
}

for (let i = 2; i <= 20; i++) {
  if (i % 2 !== 0) {
    continue;
  }
  console.log(i);
}

for (let i = 1; i <= 70; i++) {
  if (i % 7 !== 0) {
    continue;
  }
  console.log(i);
}

const n = 5;

for (let i = 0; i <= n; i++) {
  console.log(i);
}

let num = 0;

while (num < 20) {
  num += 1;
  if (num % 3 === 0) {
    continue;
  }
  console.log(num);
}
