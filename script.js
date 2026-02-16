// question no 1

// var now = new Date();
//     document.write("Date: " + now.toDateString() + "<br>");
//     document.write("Time: " + now.toLocaleTimeString());


// question no 2
// var now = new Date();           
//     var monthIndex = now.getMonth(); 

//     var months = [
//         "January", "February", "March", "April",
//         "May", "June", "July", "August",
//         "September", "October", "November", "December"
//     ];

//     alert("Current Month: " + months[monthIndex]);


// question no 3

// var now = new Date();        
// var dayIndex = now.getDay();

// var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

// alert(days[dayIndex]);


// question no 4

// var now = new Date();        
// var day = now.getDay();     

// if (day === 0 || day === 6) {
//     alert("It's Fun day");
// } else {
//     alert("Have a good day");
// }


// question no 5

// var now = new Date();          
// var date = now.getDate();     

// if (date < 16) {
//     alert("First fifteen days of the month");
// } else {
//     alert("Last days of the month");
// }


// question no 6

// var currentDate = new Date();

// millisecondsSince1970 = currentDate.getTime();

// minutesSince1970 = millisecondsSince1970 / (1000 * 60);

// document.write("Current Date: " + currentDate + "<br>");
// document.write("Milliseconds since Jan 1, 1970: " + millisecondsSince1970 + "<br>");
// document.write("Minutes since Jan 1, 1970: " + minutesSince1970);

// question no 7

// var now = new Date();      
// var hours = now.getHours(); 

// if (hours > 12) {
//     alert("Its PM");
// } else {
//     alert("Its AM");
// }


// question no 8

// var laterDate = new Date(2020, 11, 31);

// document.write("Later Date: " + laterDate);


// question no 9

// var ramadanStart = new Date(2015, 5, 18); // Month 5 = June (0 se start hota hai)

// var today = new Date();

// var diff = today.getTime() - ramadanStart.getTime();

// var daysPassed = Math.floor(diff / (1000 * 60 * 60 * 24));

// alert(daysPassed + " days have passed since 1st Ramadan (June 18, 2015)");


// question no 10

// var referenceDate = new Date(1970, 0, 1); 

// var beginning2015 = new Date(2015, 0, 1); 

// var diffMilliseconds = beginning2015.getTime() - referenceDate.getTime();

// var diffSeconds = diffMilliseconds / 1000;

// document.write("Seconds elapsed between Jan 1, 1970 and Jan 1, 2015: " + diffSeconds);


// question no 11

// var currentDate = new Date();

// var currentHour = currentDate.getHours();
// document.write("Current Hour: " + currentHour + "<br>");

// currentDate.setHours(currentHour + 1);

// document.write("Updated Date & Time (1 hour ahead): " + currentDate)


// question 12 

// var currentDate = new Date();

// var currentYear = currentDate.getFullYear();

// currentDate.setFullYear(currentYear - 100);

// alert("Date 100 years back: " + currentDate);


// question no 13

// var age = prompt("Ap is saal kitni age ke ho gye?? yaa honge wo enter karen:");

// var currentDate = new Date();
// var currentYear = currentDate.getFullYear();

// var birthYear = currentYear - age;

// document.write("Your Age is: " + age + "<br>");
// document.write("Your Birth Year is: " + birthYear);


// question no 14

// var customerName = "Abdul Hafeez";
// var currentDate = new Date();
// var currentMonth = currentDate.toLocaleString('default', { month: 'long' });

// var numberOfUnits = 410;
// var chargesPerUnit = 16;

// var netAmount = numberOfUnits * chargesPerUnit;
// var lateSurcharge = 350;
// var grossAmount = netAmount + lateSurcharge;

// document.write("<h2>K-Electric Bill</h2>");
// document.write("Customer Name: " + customerName + "<br>");
// document.write("Current Month: " + currentMonth + "<br><br>");

// document.write("Number of Units: " + numberOfUnits + "<br>");
// document.write("Charges per Unit: " + chargesPerUnit.toFixed(2) + "<br><br>");

// document.write("Net Amount Payable (within Due Date): " + netAmount.toFixed(2) + "<br>");
// document.write("Late Payment Surcharge: " + lateSurcharge.toFixed(2) + "<br>");
// document.write("Gross Amount Payable (after Due Date): " + grossAmount.toFixed(2));


// chapter no 35 to 38


// question no 1

// function showDateTime() {

//     var now = new Date();

//     document.getElementById("result").innerHTML = now;
// }


// question no 2

// function greetUser(firstName, lastName) {
//     var fullName = firstName + " " + lastName;
//     alert("Hello, " + fullName + "! Welcome!");
// }

// var fName = prompt("Enter your First Name:");
// var lName = prompt("Enter your Last Name:");

// greetUser(fName, lName);


// question no 3

// function addNumbers(num1, num2) {
//     return num1 + num2;
// }

// var firstNum = Number(prompt("Enter the first number:"));
// var secondNum = Number(prompt("Enter the second number:"));

// var sum = addNumbers(firstNum, secondNum);

// alert("The sum of " + firstNum + " and " + secondNum + " is: " + sum);


// question no 4

// function calculate(num1, num2, operator) {
//     var result;

//     if (operator === "+") {
//         result = num1 + num2;
//     } else if (operator === "-") {
//         result = num1 - num2;
//     } else if (operator === "*") {
//         result = num1 * num2;
//     } else if (operator === "/") {
//         if (num2 === 0) {
//             return "Error: Division by zero!";
//         }
//         result = num1 / num2;
//     } else {
//         return "Invalid operator!";
//     }

//     return result;
// }

// var firstNum = Number(prompt("Enter the first number:"));
// var secondNum = Number(prompt("Enter the second number:"));
// var operator = prompt("Enter the operator (+, -, *, /):");

// var output = calculate(firstNum, secondNum, operator);

// document.write("Result: " + output);


// question no 5

// function squareNumber(num) {
//     return num * num;
// }

// var number = Number(prompt("Enter a number to square:"));

// var squared = squareNumber(number);

// document.write("The square of " + number + " is: " + squared);


// question no 6

// function factorial(n) {
//     if (n < 0) {
//         return "Factorial not defined for negative numbers";
//     }
    
//     var fact = 1;
//     for (var i = 1; i <= n; i++) {
//         fact *= i;
//     }
//     return fact;
// }

// var number = Number(prompt("Enter a number to calculate factorial:"));

// var result = factorial(number);

// document.write("Factorial of " + number + " is: " + result);


// question no 7

// function displayCounting(start, end) {
//     if (start > end) {
//         document.write("Start number should be less than or equal to End number.");
//         return;
//     }

//     document.write("Counting from " + start + " to " + end + ":<br>");

//     for (var i = start; i <= end; i++) {
//         document.write(i + " ");
//     }
// }

// var startNum = Number(prompt("Enter the start number:"));
// var endNum = Number(prompt("Enter the end number:"));

// displayCounting(startNum, endNum);


// question no 8

// function calculateHypotenuse(base, perpendicular) {

//     function calculateSquare(num) {
//         return num * num;
//     }

//     var hypotenuseSquared = calculateSquare(base) + calculateSquare(perpendicular);
//     var hypotenuse = Math.sqrt(hypotenuseSquared);
//     return hypotenuse;
// }

// var base = Number(prompt("Enter the base of the triangle:"));
// var perpendicular = Number(prompt("Enter the perpendicular of the triangle:"));

// var hypotenuse = calculateHypotenuse(base, perpendicular);

// document.write("The hypotenuse of the triangle is: " + hypotenuse.toFixed(2));


// question no 9

// function calculateRectangleArea(width, height) {
//     return width * height;
// }

// var area1 = calculateRectangleArea(10, 5);
// document.write("Area (using direct values): " + area1 + "<br>");

// var w = 12;
// var h = 8;
// var area2 = calculateRectangleArea(w, h);
// document.write("Area (using variables): " + area2 + "<br>");


// question no 11

// function toTitleCase(str) {
//     var words = str.split(" "); 
//     for (var i = 0; i < words.length; i++) {
//         words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1).toLowerCase();
//     }
//     return words.join(" ");     
// }

// var inputStr = prompt("Enter a string:");
// var outputStr = toTitleCase(inputStr);

// console.log("Original String: " + inputStr);
// console.log("Title Case String: " + outputStr);


// question no 12

// function findLongestWord(str) {
//     var words = str.split(" "); 
//     var longestWord = "";

//     for (var i = 0; i < words.length; i++) {
//         if (words[i].length > longestWord.length) {
//             longestWord = words[i];
//         }
//     }

//     return longestWord;
// }

// var inputStr = prompt("Enter a string:");
// var longest = findLongestWord(inputStr);

// console.log("Original String: " + inputStr);
// console.log("Longest Word: " + longest);


// question no 14

// geometry smjh nhi aati 

