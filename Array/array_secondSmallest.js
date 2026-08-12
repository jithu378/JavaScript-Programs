// find second smallest element in an array

let arr = [89,56,700];
let small = arr[0], secondSmall = arr[1];
for(let value of arr){
    if(value < small){
        secondSmall = small;
        small = value;
    } else if(value < secondSmall && value != small){
        secondSmall = value;
    }
}
console.log(secondSmall);