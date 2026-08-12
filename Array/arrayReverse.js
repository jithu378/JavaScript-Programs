// array reverse
let arr = [1,2,3,4,5,6,7,8,9,10];
let rev = [], count = 0;

for(let i = arr.length-1; i >= 0; i--){
    rev[count] = arr[i];
    count++;
}
console.log(rev);