// largfest element in an array
let arr = [5,2,7,1,0];
let large = arr[0];
for(let value of arr){
    if(value > large){
        large = value;
    }
}
console.log(large);