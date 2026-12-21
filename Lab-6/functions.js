"use strict"



// function cubeNumber(n){
//     let cube = n*n*n;
//     return cube;
// };

// let n = parseInt(prompt("Number daalde Ustaad"));
// const cubeOfN = cubeNumber(n);
// alert(`cube of ${n} is ${cubeOfN}`)


//?–––––––––––––––––––––––––––––––––––––––––––––––––––––


// function isAdult(age){
//     if(age >= 18){
//         return true
//     }
//     else{
//         return false
//     };
// };
// let n = parseInt(prompt('Enter your Age'));
// alert(isAdult(n));


//?––––––––––––––––––––––––––––––––––––––––––––––––––––––


// function calculateBMI(weight, height){
//     const bmi = weight / (height * height);
//     return bmi;
// };

// let height = parseFloat(prompt("Enter your Height"));
// let weight = parseInt(prompt("Enter your weight"));
// alert(calculateBMI(weight , height));


//?––––––––––––––––––––––––––––––––––––––––––––––––––––––


// function gradeFromMarks(marks){
//     if(marks >= 90){
//         return "A"
//     }
//     else if(marks >= 75){
//         return "B"
//     }
//     else if(marks >= 50){
//         return "C"
//     }
//     else{
//         return "F"
//     };
// };

// const marks = [90, 89, 75, 74, 50, 49];
// let i = 0;
// while (i < marks.length){
//     console.log(gradeFromMarks(marks[i]));
//     i += 1;
// };


//?––––––––––––––––––––––––––––––––––––––––––––––––––––––


// function applyDiscount(price, isMember = false){
//     if (isMember){
//         return price - (price/10)
//     }
//     else{
//         return price
//     };
// };

// console.log(applyDiscount(500, true))


//?––––––––––––––––––––––––––––––––––––––––––––––––––––––


// function countVowels(word){
//     let i = 0;
//     let vowels = 0;
//     while(i < word.length){
//         if (word[i] === "a" || word[i] === "e" || word[i] === "i" || word[i] === "o" || word[i] === "u"){
//             vowels += 1;
//         };
//         i += 1;
//     };
//     return vowels
// }

// console.log(countVowels("banana"))


//?–––––––––––––––––––––––––––––––––––––––––––––––––––––––

//! Functions inside functions

// function sumOfSquareAndCube(x){
//     return square(x) + cube(x);
// };

// function square(x){
//     return x*x;
// };

// function cube(x){
//     return x*x*x;
// };

// console.log(sumOfSquareAndCube(4));


//?–––––-––––––––––––––––––––––––––––––––––––––––––––––––––


// function isPositive(x){
//     if(x>=0){
//         return true;
//     }
//     else{
//         return false;
//     };
// };

// function absoluteValue(x){
//     // if (x < 0){
//     //     x = -1*x;
//     // }
//     // return x;
//     return Math.abs(x);
// };

// function safeSquareRoot(x){
//     if(isPositive(x)){
//        return Math.sqrt(x);
//     }
//     else{
//         let n = absoluteValue(x);
//         return Math.sqrt(n);
//     };
// };

// console.log(safeSquareRoot(-36));


//?–––––––––––––––––––––––––––––––––––––––––––––––––––––––––


function findMax(numbers){
    if(Array.isArray(numbers)==false | numbers.length==0){
        return "Not a Array";
    }
    else{
        let i = 0;
        let max = numbers[0];
        while (i < numbers.length){
            if (numbers[i] > max){
                max = numbers[i];
            };
            i+=1;
        };
        return max;
    };
};

console.log(findMax([4, 19, 7, 12]));
console.log(findMax(true));
console.log(findMax("Crazy shit"));


//?––––––––––––––––––––––––––––––––––––––––––––––––––––––––––


// function totalPrice(products){
//     let i = 0;
//     let sum = 0;
//     while (i < products.length){
//         sum += products[i]["price"];
//         i += 1;
//     };
//     return sum
// };

// const products = [
// { title: "Pen", price: 10 },
// { title: "Notebook", price: 45 },
// { title: "Bag", price: 500 }
// ];
// console.log(totalPrice(products))


//?––––––––––––––––––––––––––––––––––––––––––––––––––––––––––