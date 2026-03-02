let number = prompt("Enter numbers ")
if (number >= 10) {
    console.log("The number is greater then 10")
}
else { console.log("The number is less than or equal to 10") }
// Done task 1
let filedelete = confirm("Are u sure u want to delete this file?")
if (filedelete) {
    console.log("File deleted")
} else console.log("Deletion cancelled")

let age = prompt("How old are u")
if (age < 18) {
    console.log("You are still a teenager ")
} else if (18 < age < 30)
    console.log("You are a young adult ")
else
    console.log("You are an adult")

let pick = prompt("pick a number")
let picknumber = (pick % 2 == 0) ? "Even number " : "Odd number "
console.log(picknumber)

let dayNumber = Number(prompt("Enter a number from 1 to 7:"))
let message;

switch (dayNumber) {
    case 1:
        message = "Monday";
        break;
    case 2:
        message = "Tuesday";
        break;
    case 3:
        message = "Wednesday";
        break;
    case 4:
        message = "Thursday";
        break;
    case 5:
        message = "Friday";
        break;
    case 6:
        message = "Saturday";
        break;
    case 7:
        message = "Sunday";
        break;
    default:
        message = "huh";
        break;
}

console.log(message);

// task 6
let firstNum = prompt("Type your first number:");

let secondNum = prompt("Type your second number:");

let n1 = Number(firstNum);

let n2 = Number(secondNum);

if (n1 === n2) {

    console.log("Numbers are equal");

} else {

    let message = (n1 > n2) ? "First number is greater" : "Second number is greater";

    console.log(message);

}

//additional
let monthNumber = prompt("Enter a month number (1 to 12):");
let month = Number(monthNumber);

switch (month) {
    // Stacking cases that share the same result
    case 12:
    case 1:
    case 2:
        console.log("It is Winter");
        break;

    case 3:
    case 4:
    case 5:
        console.log("It is Spring");
        break;

    case 6:
    case 7:
    case 8:
        console.log("It is Summer");
        break;

    case 9:
    case 10:
    case 11:
        console.log("It is Autumn");

    default:
        console.log("huh ");
        break;
}