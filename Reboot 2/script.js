// let marks = 90;
// let abc = 0;
// if (true){
//     let x = 10;
//     let abc = 20;
//     console.log(abc);
//     if (true){
//         let abc = 10;
//         console.log(abc);
//     }
//     console.log(abc);
// }
// console.log(abc);

// let marks = 90;
// let abc = 0;
// if (true){
//     let x = 10;
//     let abc = 20;
//     console.log(abc);
//     if (true){
//         abc = 10;
//         console.log(abc);
//     }
//     console.log(abc);
// }
// console.log(abc);

// let i = 0;
// i++
// while(i<10) {
//     console.log("hello" , i );
//     i++;
// }
// let i = 1;
// while (i <=  10){
//     console.log(10 + "X" + i + " = " + (10 * i));
//     i ++;
// }
// let i = 1;
// let sum = 0;
// while(i <= 50){
//     sum  = sum + i
//     i++
// }
// console.log(sum);

// let userInput = Number(prompt("Enter a number"));
// console.log(userInput);
// console.log(typeof userInput);

// let userInput = parseInt(prompt("Enter a number"));
// console.log(userInput);
// console.log(typeof userInput);

// let userInput = parseFloat(prompt("Enter a number"));
// console.log(userInput);
// console.log(typeof userInput);

// let userInput =prompt("Enter yes/no");
// let count = 0;
// while (userInput!="no"){
//     userInput = prompt("Enter yes/no");
//     count++;
// }
// console.log("You have entered no");
// console.log("Number of times you entered yes: " + count);

// let userInput =prompt("Enter a number");
// let sum = 0;

// while (userInput != "no"){
//    sum = sum + parseInt(userInput);
//     userInput = prompt("Enter a number");
// }
// console.log("sum", sum);

// let number = prompt("Enter a number")
// while (1<=number>=15){
//     if (number%3===0 && number%5===0){
//         console.log("FizzBuzz")
//     }else if (number%5===0){
//         console.log("Buzz")

//     }else if (number%3===0 ){
//         console.log("Fizz")
//     }
//     else{
//         console.log(number)
//     }
// }
// let number = 1
// while (number<=15){
//     if (number%3===0 && number%5===0){
//         console.log("FizzBuzz")
//     }else if (number%5===0){
//         console.log("Buzz")

//     }else if (number%3===0 ){
//         console.log("Fizz")
//     }
//     else{
//         console.log(number)
//     }
//     number++;
// }

// let n = 472
// let b = 472%10
// let a = Math.floor(472/10)%10
// let c = Math.floor(472/100)
// let sum = a + b + c
// console.log(sum)
// console.log(a,b,c)

let n = 1234;
let total = 0;
while(n!=0){
    let rem = n%10;
    total += rem;
    n = Math.floor(n/10);   
}
console.log(total);