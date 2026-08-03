// count digit in a number

let num = 56280;
let temp = num; 
count = 0;
while (num > 0){
    count++;
    num = Math.floor(num/10);
}
if(count == 0){
    console.log(`1 digit in the number ${temp}`);
} else {
    console.log(`${count} digit in the number ${temp}`);
}