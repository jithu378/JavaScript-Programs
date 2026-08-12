// find second largest element in an array
let arr = [45,45,45];
let large = arr[0];
let secondLarge = null;
for(let value of arr){
    if(value > large){
        secondLarge = large;
        large = value;
    } else if(value > secondLarge && value != large){
        secondLarge = value;
    }
}
if(secondLarge == null){
    console.log("No second largest element found! all elements are same",arr)
} else {
    console.log(secondLarge);
}
