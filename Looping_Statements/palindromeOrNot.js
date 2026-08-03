// check whether the number is palindrome or not

let num = 5125;
let number = num;
let tem = 0;
let rev = 0;
while(num > 0){
    temp = num % 10;
    num = Math.floor(num / 10);
    rev = rev * 10 + temp;
}
if (rev == number){
    console.log("Palindrome");
} else {
    console.log("Not Palindrome");
}