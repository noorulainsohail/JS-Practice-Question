// 1
var num1 = 3;
var num2 = 5;

var sum =(num1 + num2);
document.write("The sum of " + num1 + " and " + num2 + " is " + sum + "."  + "<br>");

// 2
var subNum1 = 5;
var subNum2 = 3;
var subtract = (subNum1 - subNum2);
document.write("The subtraction of " + subNum1 + " and " + subNum2 + " is " + subtract + "." + "<br>");

var proNum1 = 2;
var proNum2 = 6;
var product = (proNum1 * proNum2);
document.write("The product of " + proNum1 + " and " + proNum2 + " is " + product + "." + "<br>");

var divideNum1 = 8;
var divideNum2 = 4;
var division = (divideNum1 / divideNum2);
document.write("The division of " + divideNum1 + " and " + divideNum2 + " is " + division + "." + "<br>");

var reNum1 = 6;
var reNum2 = 4;
var remainder = (reNum1 % reNum2);
document.write("The remainder of " + reNum1 + " and " + reNum2 + " is " + remainder + "." + "<br>" + "<br>")

// 3
var number1;
number1 = 6;
document.write("Value after variable declaration is " + number1 + "." + "<br>");
number1++;
document.write("Value after increment is " + number1 + "." + "<br>");
number1 = number1 + 7;
document.write("Value after addition is " + number1 + "." + "<br>");
number1--;
document.write("value after decrement is " + number1 + "." + "<br>");
number1 = number1 % 1;
document.write("The remainder is " + number1 + "." + "<br>" + "<br>");

// 4 
var movieTicketPrice = 600 ;
var totalPrice = (5 * movieTicketPrice);
document.write("Total cost to buy 5 tickets to a movie is " + totalPrice + "." + "(per person " + movieTicketPrice + ")." + "<br>")

// 5
var table = 4;

document.write("<h1>Table Of 4</h1>")
document.write(table + " x 1 = " + (table * 1) + "<br>");
document.write(table + " x 2 = " + (table * 2) + "<br>");
document.write(table + " x 3 = " + (table * 3) + "<br>");
document.write(table + " x 4 = " + (table * 4) + "<br>");
document.write(table + " x 5 = " + (table * 5) + "<br>");
document.write(table + " x 6 = " + (table * 6) + "<br>");
document.write(table + " x 7 = " + (table * 7) + "<br>");
document.write(table + " x 8 = " + (table * 8) + "<br>");
document.write(table + " x 9 = " + (table * 9) + "<br>");
document.write(table + " x 10 = " + (table * 10) + "<br>" + "<br>");

// 6
// CELSIUS TO FAHRENHEIT
var celsius = 25;
var fahrenheit = (celsius * 9/5)+ 32;
document.write(celsius + "°C is " + fahrenheit + "°F." + "<br>");

// FAHRENHEIT TO CELSIUS
var fahrenheitTemp = 46;
var celsiusTemp = (fahrenheitTemp - 32) *5/9;
document.write(fahrenheitTemp + "°F is " + celsiusTemp + "°C." + "<br>" + "<br>");

// 7
var item1Price = 600;
var item1Quantity = 5;
var item2Price = 550;
var item2Quantity = 3;
var shippingCharges = 200;
var totalCost =(item1Price * item1Quantity + item2Price * item2Quantity);
document.write("<h1>Shopping Cart</h1>")
document.write("Price of 1st item is " + item1Price + "." + "<br>");
document.write("Quantity of item 1 is " + item1Quantity +"." + "<br>");
document.write("Price of 2nd item is " + item2Price + "." + "<br>");
document.write("Quantity of item 2 is " + item2Quantity + "." + "<br>");
document.write("Shipping Charges " + shippingCharges + "." + "<br>" + "<br>");
document.write("Total cost of your order is " + totalCost + "." + "<br>" + "<br>");

// 8
var marks = 110;
var marksObtained = 980;
var percent = (marksObtained/marks * 100);
document.write("<h1>Mark Sheet</h1>");
document.write("Total Marks: " + marks + "<br>");
document.write("Obtained Marks: " + marksObtained + "<br>");
document.write("Percentage: " + percent + "%." + "<br>" + "<br>");

// 9
var totalPKR =(10 * 104.80) + (25 * 28);
document.write("Total currency in PKR is " + totalPKR + "." + "<br>" + "<br>");

// 10
var _num = 3 ;
var result = ((_num + 5) * 10) /2;
document.write("The result is " + result + "." );

// 11
var recentYear = 2026;
var birthYear = 2011;
var age = (recentYear - birthYear);
document.write("<h1>Age Calculator</h1>" );
document.write("Current year: " + recentYear + "<br>");
document.write("Birth year: " + birthYear + "<br>");
document.write("Age: " + age);

// 12
var radius = 25;
var pie = 3.14;
var cicumference = (2 * pie * radius);
var area = (pie * radius * radius);
document.write("<h1>The Geometrizer</h1>");
document.write("The radius of a circle is " + radius + "<br>");
document.write("The circumference is " + cicumference + "<br>");
document.write("The area is " + area);

// 13
var snack = "Pizza";
var currentAge = 15;
var maxAge = 65;
var snacksPerDay = 3;
var total = (maxAge - currentAge)* 365 * snacksPerDay;
document.write("<h1>Lifetime Supply Calculator</h1>");
document.write("You will need " + total + " pizza to last you until the ripe old age of " + maxAge);

