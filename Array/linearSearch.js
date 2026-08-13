// linear search

let arr = [23,5,67,1,4,8];
let search = 1, flag;

for(let value of arr){
    if(value == search){
        flag = 0;
    }
}
if(flag == 0){
    console.log(`Search element found`);
} else {
    console.log(`Search element not found`);
}