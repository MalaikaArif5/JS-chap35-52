// ================= Assignment 35-38 =================

// Q1: Show current date & time
function showDateTime() {
  alert(new Date());
}

// Q2: Greet User
function greetUser() {
  var fname = document.getElementById("fname").value;
  var lname = document.getElementById("lname").value;
  alert("Hello " + fname + " " + lname);
}

// Q3: Add numbers
function addNumbers() {
  var n1 = parseFloat(document.getElementById("num1").value);
  var n2 = parseFloat(document.getElementById("num2").value);
  alert("Sum = " + (n1 + n2));
}

// Q4: Calculator
function calculator() {
  var n1 = parseFloat(document.getElementById("calc1").value);
  var n2 = parseFloat(document.getElementById("calc2").value);
  var op = document.getElementById("operator").value;
  var result;
  if (op === "+") result = n1 + n2;
  else if (op === "-") result = n1 - n2;
  else if (op === "*") result = n1 * n2;
  else if (op === "/") result = n1 / n2;
  alert("Result = " + result);
}

// Q5: Square
function squarePrompt() {
  var n = parseInt(prompt("Enter number:"));
  alert("Square = " + (n * n));
}

// Q6: Factorial
function factorialPrompt() {
  var n = parseInt(prompt("Enter number:"));
  var fact = 1;
  for (var i = 1; i <= n; i++) fact *= i;
  alert("Factorial = " + fact);
}

// Q7: Counting
function countingPrompt() {
  var start = parseInt(prompt("Start:"));
  var end = parseInt(prompt("End:"));
  var out = "";
  for (var i = start; i <= end; i++) out += i + " ";
  alert(out);
}

// Q8: Hypotenuse
function hypotenusePrompt() {
  var base = parseInt(prompt("Base:"));
  var perp = parseInt(prompt("Perpendicular:"));
  function square(n) { return n * n; }
  var hyp = Math.sqrt(square(base) + square(perp));
  alert("Hypotenuse = " + hyp);
}

// Q9: Rectangle Area
function rectangleAreaPrompt() {
  var w = parseInt(prompt("Width:"));
  var h = parseInt(prompt("Height:"));
  alert("Area = " + (w * h));
}

// Q10: Palindrome
function palindromePrompt() {
  var str = prompt("Enter word:");
  var rev = str.split("").reverse().join("");
  alert(str === rev ? "Palindrome" : "Not Palindrome");
}

// Q11: Capitalize
function capitalizePrompt() {
  var str = prompt("Enter sentence:");
  var words = str.split(" ");
  for (var i = 0; i < words.length; i++) {
    words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
  }
  alert(words.join(" "));
}

// Q12: Longest Word
function longestWordPrompt() {
  var str = prompt("Enter sentence:");
  var words = str.split(" ");
  var longest = "";
  for (var i = 0; i < words.length; i++) {
    if (words[i].length > longest.length) longest = words[i];
  }
  alert("Longest word: " + longest);
}

// Q13: Count Letter
function countLetterPrompt() {
  var str = prompt("Enter string:");
  var letter = prompt("Enter letter:");
  var count = 0;
  for (var i = 0; i < str.length; i++) {
    if (str.charAt(i) === letter) count++;
  }
  alert("Occurrences = " + count);
}

// Q14: Circle Properties
function circlePrompt() {
  var r = parseFloat(prompt("Enter radius:"));
  var circum = 2 * Math.PI * r;
  var area = Math.PI * r * r;
  alert("Circumference = " + circum + "\nArea = " + area);
}

// ================= Assignment 43-48 =================

// Q1: Alert on link
function alertLink() {
  alert("Link clicked!");
}

// Q3: Delete row
function deleteRow(btn) {
  var row = btn.parentNode.parentNode;
  row.parentNode.removeChild(row);
}

// Q4: Change image
function changeImage() {
  document.getElementById("hoverImg").src = "https://via.placeholder.com/150/FF0000";
}
function resetImage() {
  document.getElementById("hoverImg").src = "https://via.placeholder.com/150/0000FF";
}

// Q5: Counter
var counter = 0;
function increaseCounter() {
  counter++;
  document.getElementById("counter").innerHTML = counter;
}
function decreaseCounter() {
  counter--;
  document.getElementById("counter").innerHTML = counter;
}

// ================= Assignment 49-52 =================

// Q1: Signup Form
function signupForm(e) {
  e.preventDefault();
  var name = document.getElementById("sname").value;
  var email = document.getElementById("semail").value;
  document.getElementById("formData").innerHTML = "Name: " + name + ", Email: " + email;
}

// Q2: Read More
function readMore() {
  document.getElementById("itemDetail").innerHTML = "This is short detail... plus full detail shown after clicking read more.";
}

// Q3: Student Table with Edit/Delete
var editIndex = -1;
function addStudent(e) {
  e.preventDefault();
  var name = document.getElementById("stName").value;
  var cls = document.getElementById("stClass").value;
  var table = document.getElementById("studentData");
  var row = table.insertRow(-1);
  row.insertCell(0).innerHTML = name;
  row.insertCell(1).innerHTML = cls;
  row.insertCell(2).innerHTML =
    "<button onclick='editStudent(this)'>Edit</button> <button onclick='deleteRow(this)'>Delete</button>";
}

function editStudent(btn) {
  var row = btn.parentNode.parentNode;
  editIndex = row.rowIndex;
  document.getElementById("editName").value = row.cells[0].innerHTML;
  document.getElementById("editClass").value = row.cells[1].innerHTML;
  document.getElementById("editForm").style.display = "block";
}

function updateStudent() {
  var table = document.getElementById("studentData");
  var row = table.rows[editIndex];
  row.cells[0].innerHTML = document.getElementById("editName").value;
  row.cells[1].innerHTML = document.getElementById("editClass").value;
  document.getElementById("editForm").style.display = "none";
}
