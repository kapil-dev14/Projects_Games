// let user = document.getElementById("username");
// let pass = document.getElementById("password");
// let btn = document.getElementById("loginButton");
// btn.addEventListener("click", function (e) {
//   e.preventDefault();
//   let username = user.value.trim();
//   let password = pass.value.trim();
//   if (username === "admin" && password === "admin123") {
//     alert("Admin logged in successfully.");
//   } else if (username === "manager" && password === "manager123") {
//     alert("Manager accessed login portal.");
//   } else if (username === "sr.dev" && password === "srdev123") {
//     alert("Login successful sr.dev");
//   } else if (username === "jr.dev" && password === "jrdev123") {
//     alert("Login successful jr.dev");
//   } else if (username == "" && password == "") {
//     alert("Please enter username and password.");
//   } else {
//     alert("Invalid username or password.");
//   }
// });

// for loop  question
// let n = Number(prompt("enter random numbers: "));
// let sum = 0;
// for (i = 0; i < n; i++) {
//   sum += i;
// }
// console.log("sum of total number is: ", sum);

// let num = Number(prompt("enter random numbers: "));
// let total = 0;
// while (num !== 0) {
//   total += num;
//   num = Number(prompt("enter random numbers: "));
// }
// console.log(`total value is: ${total}`);

function add(a, b) {
  return a + b;
}
let sum = add(100, 200);
console.log(sum);
