// variables
let name = "Jithu Biju";
let age = 21;
let place = "Kottayam";

console.log(`Name : ${name}`);
console.log(`Age : ${age}`);
console.log(`Place : ${place}`);

// datatypes
let a = "100"; // string
let b = 100; // number
let c = true; // boolean
let d; // undefined
let e = null; // null
let f = 12345678901234567890n; //bigInt

// type of
let x = "Hello";
let y = 25;
let z = false;
console.log(typeof x);
console.log(typeof y);
console.log(typeof z);

// scope 
a = 150;
{
    let a = 10;
    console.log(a); // 10
}

console.log(a); // 150
