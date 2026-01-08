function sum(a, b) {
  return a + b;
}
let ans = sum(5, 6);
console.log("Sum is: ", ans);

const sum1 = function (a, b) {
  return a + b;
};
let ans1 = sum1(10, 15);
console.log("Sum is: ", ans1);

function loginUsermessage(username) {
  return `Welcome back ${username} !`;
}
console.log(loginUsermessage("Sneha"));
console.log(loginUsermessage(""));
console.log(loginUsermessage());


function loginUsermessage1(username = "Guest") {
  return `Welcome back ${username} !`;
}
console.log(loginUsermessage1("Sneha"));
console.log(loginUsermessage1(""));
console.log(loginUsermessage1());
