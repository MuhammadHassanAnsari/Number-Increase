// // Single element selector

// let element = document.getElementById("btn")
// console.log(btn)


// var button = document.getElementById("myBtn");


// button.onclick = function() {
//     alert("Button clicked!");
// }

// console.log(button.innerText); 

alert("Welcome to Digital Counter");


let button = document.getElementById("increase");

let number = 0;

button.onclick = function() {
    number = number + 1;
    console.log(number);
    alert(number);
}


