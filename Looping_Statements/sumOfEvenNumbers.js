// print sum of n even numbers

let n = 50;
sum = 0;
for(let i = 0; i <= n; i++){
    if(i%2 == 0){
        sum = sum + i;
    }
}
console.log(sum);