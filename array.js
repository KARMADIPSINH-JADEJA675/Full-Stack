// nums = [10, 20, 30, 40, 50,"Karma",false];
// //console .log(nums);

// // for(i=0; i<nums.length; i+=2){
// //     console.log(nums[i]);
// // }
 
// for(let i of nums){
//     console.log(i);
// }

name = "Karma";
console.log(typeof name);

marks = 70;
console.log(typeof marks);

isMarried = false;
console.log(typeof isMarried);

score = null;
console.log(typeof score);

const PI = 3.14;

// ---------------------------let , var, const--------------------------------

// var : can be redeclared and updated (function scoped)
var a ; // declaration
var a ;

var a = 10; // initialization
var a = 20;

console.log(a); // 20

// let : can be updated but not redeclared (block scoped)
let b = 10;
b = 20;
console.log(b); // 20

// const : cannot be updated and redeclared (block scoped)
const c = 10;
// c = 20; // This would result in an error
console.log(c); // 10

{
    let teacher = "Karma";
    console.log(teacher); // Karma
}
let teacher = "Vinay sir";
console.log(teacher); // Vinay sir

{
    var marks = 70;
}
console.log(marks); // 70

// Object : it is a names collection of data
const object = {
    name: "Karma",
    age: 25,
    isMarried: false
};
console.log(object.name); // "Karma"
console.log(object.age); // 25
console.log(object.isMarried); // false

for(let key in object){
    console.log(key) //it gives the keys
    console.log(key, object[key]); // it gives the values
}