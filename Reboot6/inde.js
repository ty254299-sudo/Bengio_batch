// let heading1= document.querySelector("body");
// console.log(heading1.innerText);
// heading1.innerText="byyy world";
// heading1.style.color="white";
// heading1.style.backgroundColor="Black"

// let headings=document.querySelectorAll("#first-heading");
// document.getElementById("first-heading");
// headings[1].innerText="alsi";

// const heading2= document.getElementById("second-heading")
// heading2.style.color="red"

// const heading2 = document.querySelectorAll("h1")
// let i = 0
// while (i < heading2.length){
//     heading2[i].style.color="red"
//     i++
// }
// console.log(heading2)
// let var1 = document.getElementById("first-div")
// var1.innerHTML=`
// <p>This is innerHTML</p>
// <h1>heading 1 added</h1>
// `
// let var2 = document.getElementById("second-div")
// var2.innerHTML=`
// <p>My name is Tushar</p>
// <h1> city = Mahandergarh</h1>
// <h2> pincode = 123029</h2>
// <h3> current address = sohna</h3>
// `

let movies=[
    {title:"harry",rating:10},
    {title:"doomsday",rating:20},
    {title:"vibe",rating:8}
]
// let div = document.getElementById("first-div");
// let i= 0
// while(i<movies.length){
//     div.innerHTML+=`
//     <h1>${movies[i].title}</h1>
//     <h2>${movies[i].rating}</h2>
//     `
//     i++
// }

let div = document.getElementById("first-div")
let i = 0
while(i<movies.length){
    div.innerHTML+=`
    <h1>${movies[i].title}</h1>
    <h2>${movies[i].rating}</h2>
    `
    i++
}
