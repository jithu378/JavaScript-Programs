// print multiplication table of N number upto N times

// using for loop
let num = 3;
let upto = 10
for(let i = 1; i <= upto; i++){
    console.log(`${num} * ${i} = ${num * i}`);
}

console.log(" ") // add a blank space between this two code for a neat look


// using while loop

let num1 = 5;
let upto1 = 20;
if(upto == 0){
    console.log("Enter upto value not zero, give a higher number")
} else {
    let j = 1;
    while(j <= upto1){
        console.log(`${num1} * ${j} = ${num1 * j}`);
        j++;
    }
}