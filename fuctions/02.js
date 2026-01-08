//rest operator
//u can pass multiple arguments to a function using rest operator
function calculateCartPrice(...num1) {
  let sum = 0;
  for (let ele of num1) {
    sum += ele;
  }
  return sum;
}
console.log(calculateCartPrice(5, 10, 20));

//passing object as argument to a function
const user = {
  username: "sneha",
  age: 19,
};
handleObject(user);
function handleObject(abc) {
  console.log("username is: ", abc.username);
  console.log("age is: ", abc.age);
}
//handleObject(user);
handleObject({
  username: "Raj",
  age: 25,
});


const arr = [1, 2, 3];
function printArrayElements(...arr) {
    for (let ele of arr) {  
        console.log(ele);
    }
    return arr[1];
}
printArrayElements(arr); 
printArrayElements(4); 
printArrayElements(5, 6, 7, 8); 
printArrayElements("Sneha");
console.log(printArrayElements(10, 20, 30, 40));