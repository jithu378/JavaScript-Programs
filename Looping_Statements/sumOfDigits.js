// sum of digits in a number

let num = 415;
let sum = 0;
let temp = 0;
while (num > 0){
    temp = num % 10;
    num = Math.floor(num / 10);
    sum = sum + temp;
}
console.log(sum);
