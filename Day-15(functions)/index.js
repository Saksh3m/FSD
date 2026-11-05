"use strict"
// //function declaration
// // userName is parameter
// function greet(userName){
//     console.log(`All Gud?? ${userName}`)
// }

// // invocation / run
// greet("AJ");
// greet("Golu");
// greet();
// // AJ , Golu are arguments here

//––––––––––––––––––––––––––––––––––––––––––––––––––

// console.log("Start")
// function printPrice(item , usd){
//     const inr = Math.round(usd * 100)
//     console.log(`${item} : ${inr}`);
// };
// //Global Execution Context
// printPrice("Honey Jar", 6.99);
// printPrice("Kiwi" , 2.49);


//–––––––––––––––––––––––––––––––––––––––––––––––––––

// function add(a, b) {
//     console.log(a + b);
// }
// let result = add(2, 3);
// console.log(result);
// console.log(add(10, 20) + 2);

//–––––––––––––––––––––––––––––––––––––––––––––––––––

// function sum(a, b) {
//     return a + b;
// }
// let answer = sum(2, 3);
// console.log(answer);
// console.log(sum(10, 20) * 2);\

//––––––––––––––––––––––––––––––––––––––––––––––––––

// function check() {
//     return "done";
//     console.log("Will this print?"); //a function end after returning a value
// }
// console.log(check());

//–––––––––––––––––––––––––––––––––––––––––––––––––––

// Defualt Values
function welcome(name = "Guest", city = "Momo") { //Guest is a defualt value for name
    console.log(`Welcome, ${name} lives in ${city}`);
}
welcome("Ravi");
welcome();
welcome(undefined , "Jaipur");
welcome("AJ","Delhi")