// smallest element in an array

let arr = [10,1,100];
let small = arr[0];
for(let value of arr){
    if(value < small){
        small = value;
    }
}
console.log(small)