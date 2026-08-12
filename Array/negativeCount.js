// count the number of negative numbers in an array
let arr = [1,2,3,4,5,6,7,8,9,10,-1,-2,-3,-4,-5];
let count = 0;
for(let value of arr){
    if(value < 0){
        count++;
    }
}
console.log(count);