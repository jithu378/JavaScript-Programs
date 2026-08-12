let arr = [10,5,3,51];
console.log(arr);

// print array elements in each line
for(let value of arr){
    console.log(value);
}

// add new element at the end of the array
arr.push(12);
console.log(arr);

// remove element from the end of the array
arr.pop();
console.log(arr);

// add new element at the beginning of the array
arr.unshift(12);
console.log(arr);

// remove new element from the beginning of the array
arr.shift();
console.log(arr);