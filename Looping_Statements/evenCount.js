// print count of even digits in a number

let num = 15224;
let temp = 0;
let count = 0;

while (num > 0){
    temp = num % 10;
    if(temp%2==0){
        count++;
    }
    num = Math.floor(num / 10);
}

console.log(count);