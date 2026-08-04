// print count of odd digits in a number

let num = 152294;
let temp = 0;
let count = 0;

while (num > 0){
    temp = num % 10;
    if(temp%2!=0){
        count++;
    }
    num = Math.floor(num / 10);
}

console.log(count);