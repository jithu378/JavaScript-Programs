// check a number is amstrong or not

let num = 371;
let number = num;
let count = 0;
let val = 0;
let temp = 0;

while(num > 0){
    count++;
    num = Math.floor(num / 10);
}

num = number;

while (num > 0){
    temp = num % 10;
    val = val + temp ** count;
    num = Math.floor(num / 10);
}

if(number == val){
    console.log("Amstrong");
} else {
    console.log("Not Amstrong");
}