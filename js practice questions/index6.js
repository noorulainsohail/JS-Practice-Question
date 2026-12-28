// 1
var a = 11;

document.write("The initial value of a is: " + a);

document.write("<br><br>Value of ++a is: " + ++a);
document.write("<br>Now value of a is: " + a);

document.write("<br><br>Value of a++ is: " + a++);
document.write("<br>Now the value of a is: " + a);

document.write("<br><br>Value of --a is: " + --a);
document.write("<br>Now the value of a is: " + a);

document.write("<br><br>Value of a-- is: " + a--);
document.write("<br>Now the value of a is: " + a);

// 2
var num1 = 2, num2 = 1;
var result = --num1 - --num2 + ++num2 + num2--;

document.write("<br><br>value of a is: " + num1);
document.write("<br>value of b is: " + num2);
document.write("<br>Result is:  " + result + "<br><br>");

// 3
var userName = prompt("Enter Your Name");
alert("Hello! " + userName);

// 4
var num = prompt("Enter a number");
if (num === null || num === ""){
    num = 5;
}

document.write(num + " x 1 = " + (num * 1) + "<br>");
document.write(num + " x 2 = " + (num * 2) + "<br>");
document.write(num + " x 3 = " + (num * 3) + "<br>");
document.write(num + " x 4 = " + (num * 4) + "<br>");
document.write(num + " x 5 = " + (num * 5) + "<br>");
document.write(num + " x 6 = " + (num * 6) + "<br>");
document.write(num + " x 7 = " + (num * 7) + "<br>");
document.write(num + " x 8 = " + (num * 8) + "<br>");
document.write(num + " x 9 = " + (num * 9) + "<br>");
document.write(num + " x 10 = " + (num * 10) + "<br>" + "<br>");

// 5
var subject1 = prompt("Enter Your first subject");
var subject2 = prompt("Enter your second subject");
var subject3 = prompt("Enter your third subject");

var totalMarks = 100;

var obtainedMarks1 =+prompt("Enter obtained marks for " + subject1);
var obtainedMarks2 = +prompt("Enter obtained marks for " + subject2);
var obtainedMarks3 = +prompt("Enter obtained marks for " + subject3);

var totalObtained = obtainedMarks1 + obtainedMarks2 + obtainedMarks3;

var percentage = (totalObtained /(totalMarks * 3)* 100);

document.write("<table border = 1>");
document.write("<tr>");
document.write("<th>Subject</th>");
document.write("<th>Total marks</th>");
document.write("<th>Obtained marks</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>"+ subject1 + "</td>");
document.write("<td>"+ totalMarks + "</td>");
document.write("<td>"+ obtainedMarks1 + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>"+ subject2 + "</td>");
document.write("<td>"+ totalMarks + "</td>");
document.write("<td>"+ obtainedMarks2 + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>"+ subject3 + "</td>");
document.write("<td>"+ totalMarks + "</td>");
document.write("<td>"+ obtainedMarks3 + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<th> </th>");
document.write("<td>"+ (totalMarks * 3) + "</td>");
document.write("<td>"+ totalObtained + "</td>");
document.write("</tr>");

document.write("</table>");

document.write("<br>Percentage: " + percentage);


// REPORT CARD
var studentName = prompt("Enter your name");
var studentClass = prompt("Enter your class");
var studentRollNo = prompt("Enter your class roll number");

var totalSubjects = +prompt("Enter Total Number of Subjects");

var marksTotal = 100;
var allMarksObtained = 250;

var _subject1 = prompt("Enter Your First Subject");
var marksObtained1 = +prompt("Enter Obtained Marks in " + _subject1);

var _subject2 = prompt("Enter Your Second Subject");
var marksObtained2 = +prompt("Enter Your Obtained marks in " + _subject2);

var _subject3 = prompt("Enter Your Subject Name ");
var marksObtained3 = +prompt("Enter your Obtained Marks in " + _subject3);

var obtainedTotal = marksObtained1 + marksObtained2 + marksObtained3;
var maximumMarks =  totalSubjects * marksTotal;

var percent = (marksTotal / maximumMarks * 100);

var result = percent >= 40? "Pass" : "Fail";

document.write("<h2>Student Report Card</h2>");
document.write("Student Name: " + studentName + "<br>");
document.write("Class: " + studentClass + "<br>");
document.write("Roll Number: " + studentRollNo + "<br>");
document.write("Total Subjects: " + totalSubjects + "<br><br>");

document.write("<table border='1' cellpadding='10'>");

document.write("<tr>");
document.write("<th>Subject</th>");
document.write("<th>Total Marks</th>");
document.write("<th>Obtained Marks</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + _subject1 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marksObtained1 + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + _subject2 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marksObtained2 + "</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>" + _subject3 + "</td>");
document.write("<td>100</td>");
document.write("<td>" + marksObtained3 + "</td>");
document.write("</tr>");

document.write("</table>");

document.write("<br>Total Marks Obtained: " + allMarksObtained);

document.write("<br>Maximum Total Marks: " + maximumMarks);

document.write("<br>Percentage: " + percent + "%");

document.write("<br>Examination Result: " + result);
