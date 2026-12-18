// function greet() {
//     console.log("Hello World");
// }
// greet();   // invokes the greet function and prints "Hello World" to the console.

// function greet(firstName,lastName) {
//     console.log("Hello",firstName,lastName);
// }
// greet("Tushar","Yadav"); 



// function showBill(item,price){
//     console.log(`${item} costs Rs.${price}`);
// }
// showBill(10,"Pen")

// function introduce(name,city){
//     console.log(`${name} lives in ${city}`);
// }
// introduce("Asha");

// function printBill(item,price,qty){
//     const total = price * qty;
//     console.log(`${item} x ${qty} = Rs.${total}`);
// }
// printBill("Pen",10,4)
// printBill("Notebook",45,2)

// function printTable(n){
//     let i = 1;
//     while(i<=10){
//         console.log(`${n} x ${i} = ${n*i}`);
//         i++;
//     }
// }
// printTable(6)
function printCount(n){
    while (n >= 1){
        console.log(n);
        n--
    }
}
printCount(3)