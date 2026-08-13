// Count occurrences of an element

let arr = [10,20,30,10,10,60,50];
let count = 0; 
let target = 10;

for(let value of arr){
    if(value == target){
        count++;
    }
}

console.log(count)