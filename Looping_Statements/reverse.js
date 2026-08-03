// reverse of a number

let num = 541;
let temp = 0;
let rev = 0;
while(num > 0){
    temp = num % 10;
    num = Math.floor(num / 10);
    rev = rev * 10 + temp;
}
console.log(rev);