console.log("Script loaded");

let radius = prompt("Enter the radius of the circle: "); 

if (radius === null) {
    alert("You cancelled the input");
} else if (radius.trim() === "") {
    alert("Operation cancelled, please enter radius");
} else if(isNaN(radius)) {
    alert("Please enter a valid number");
} else if (Number(radius) <= 0) {
    alert("Please enter a positive number");
} else {
    radius = Number(radius);
    let area = Math.PI * radius * radius;
    alert("The Area is: " + area.toFixed(2));
}

