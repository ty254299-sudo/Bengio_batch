// //Calculate the cube of a number
// function cubeNumber(n){             // function decleration / defination
//     const cube = n * n * n;
//     return cube;
// }

// let n = Number(prompt("Enter a number")); //taking input from user 
// let result = cubeNumber(n); // function call
// alert(`The cube of ${n} is ${result}`);  // displaying the result

// function userAge(n){
//     if(n >= 18){
//         return true;
//     }else{
//         return false;
//     }
// }
// let age = parseInt(prompt("Enter your age"));
// let isEligible = userAge(age);
// alert(isEligible);

// function calculateBMI(weight, height) {
//     let bmi = weight / (height * height);
//     return bmi;
// }

// let weight = parseFloat(prompt("Enter your weight in kilograms:"));
// let height = parseFloat(prompt("Enter your height in meters:"));
// let bmi = calculateBMI(weight, height);
// alert(`Your BMI is: ${bmi.toFixed(2)}`);


// function gradeForMarks(marks) {
//     if (marks >= 90) {
//         return 'A';
//     } else if (marks >= 80) {
//         return 'B';
//     } else if (marks >= 70) {
//         return 'C';
//     }   else if (marks >= 60) {
//         return 'D';
//     } else {
//         return 'F';
//     }   
// }

// // and --> &&
// // or --> ||


// function applyDiscount(price, isMember = false){
//     if(isMember){
//         return price * 0.9; // 10% discount for members
//     }else{
//         return price; // no discount for non-members
//     }
// }

// let price = parseFloat(prompt("Enter the price of the item:"));
// let X = prompt("Are you a member? (yes/no)");
// let isMember ;
// if(X === "yes"){
//     isMember = true;
// }else{
//     isMember = false;
// }
// alert(applyDiscount(price,isMember));

function countVowels(word) {
    let count = 0;
    let i =  0;
    while(i < word.length){
        if (word[i] === 'a' || word[i] === 'e' || word[i] === 'i' || word[i] === 'o' || word[i] === 'u' ){
            count++;
        }
        i++;
    }
    return count;
}