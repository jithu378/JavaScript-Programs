// product of digits in a number

let num = 254;
let product = 1;
let temp = 0;
while (num > 0){
    temp = num % 10;
    num = Math.floor(num / 10);
    product = product * temp;
}
console.log(product);