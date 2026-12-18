// function executeSecond(a){
//     console.log(a);
//     // a(); // a = printHello,printhello()
//     // func()
// }

// function printhello(){
//     console.log("hello")
//     return"abc"
// }




// // executesecond(printhello())
// executeSecond(printhello())


function add(a,b){
    return a+b
}

function multiply(a,b){
    return a*b
}
function calculate(a,b,c){ //a = 2 b = 4 c= add
    return c(a,b)          // add(2,4)
}

calculate(2,4,add)