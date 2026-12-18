// let studentDetails={
//     firstName:"Tushar",
//     roll:2616400118,
//     isSmart:true,
//     marks:{
//         fsd:5,
//         python:4,
//         maths:1,
//     },
//     address:{
//         state:"Haryana",
//         city:"Mahandergarh",
//         pincode:123029
//     }
// }

// console.log(studentDetails.marks.python)
// console.log(studentDetails["address"]["city"])
// console.log(typeof studentDetails)


// let studentOneName = " Tushar"
// let studentOneRoll = "2616400118"
// let studentOneisSmart = "True"


// let studentDetails={
//     firstName:"Tushar",
//     roll:2616400118,
//     isSmart:true,
//     marks:{
//         fsd:5,
//         python:4,
//         maths:1,
//     },
//     address:{
//         state:"Haryana",
//         city:"Mahandergarh",
//         pincode:123029
//     }
// }

// ////  CRUD
// // creating new key value pair
// studentDetails.marks.cd=7
// studentDetails. hobby="Driving"
// studentDetails.firstName="Rohit"
// studentDetails.friends={bestfriend:"Sagar",enemy:"Pankaj"}
// console.log(studentDetails)
// delete studentDetails.isSmart;
// console.log(studentDetails)




// let rebootStudentsRollNumber = [ 1,3,5,7];
// let rebootStudentsName = ["dhruv","ansh","mehak"];

// // let lengthofArr = rebootStudentsRollNumber.length;
// // console.log(rebootStudentsName[2])
// let student = {age:18};
// let keyCheck = "gender"
// if (student[keyCheck]==undefined){

// }


// let rebootStudentsName = ["dhruv","ansh","mehak"];

// let i = 0;
// while(i<rebootStudentsName.length){
//     if(rebootStudentsName[i]=="ansh"){
//         console.log("its present at index",i);
//     }
//     i++;
// }

let movies =[
    {movieName:"harry poter",rating:9},
    {movieName:"doomsday",rating:10},
    {movieName:"money hiest",rating:8},
    {movieName:"vibe",rating:7}
]
function getMaxRatingMovie(movie){
let i = 0;
let maxRating = movies[0];

while(i<movies.length){
    if (movies[i].rating > maxRating.rating){
        maxRating = movies[i];
    }
    i++
}
}
console.log()