// //Global and local scope
// var globalVar = "I am a global variable";
// function checkScope() {
//   var localVar = "I am a local variable";
//   console.log(globalVar);
//   console.log(localVar);
// }
// checkScope();
// //console.log(localVar); //error: localVar is not defined

// let a = 2;
// const b = 3;
// var c = 4;
// {
//   let a = 20;
//   //b = 30;//error: Assignment to constant variable
//   var c = 40;
// }
// console.log(a); //error: a is not defined
// console.log(b); //error: b is not defined
// console.log(c); //40


function one(){
  const username = "Sneha";
  console.log(username);

  function two(){
    const age = 21;
    console.log(username);
    console.log(age);
  }

  two();
}
one();
