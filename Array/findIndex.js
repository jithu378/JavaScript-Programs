//Find the index of an element

let arr = [1,5,3,7,80,50];
let target = 80;
let index;

for(let i = 0; i < arr.length; i++){
    if(target == arr[i]){
        index = i;
    }
}
console.log(`Element ${target} is at position ${index}`);