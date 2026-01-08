// let obj = {
//   name: "Sneha",
//   age: 21,
//   city: "Pune",
//   language: ["Marathi", "Hindi", "English"],
//   food: {
//     breakfast: "Poha",
//     lunch: "Rice",
//     dinner: "Roti",
//   },
// };
// // console.log(obj);
// // console.log(typeof obj);
// // console.log(obj.name);
// // console.log(obj["name"]);
// // console.log(obj.language[1]);
// // console.log(obj.food);
// // console.log(obj.food.lunch);

// // obj.DOB = "01-01-2002"; //adding new key-value pair
// // console.log(obj.DOB);
// // obj.age = 22; //updating age
// // console.log(obj.age);
// // Object.freeze(obj); //freezing the object
// // obj.age = 30;
// // console.log(obj.age); //will not update as object is freezed

// obj.greeting = function () {
//   console.log("Hello, my name is " + this.name);
//   console.log(`I live in ${this.city}`);
// };
// obj.greeting();
// console.log(obj);

let obj = {
  name: "Sneha",
  age: 21,
  city: "Pune",
  language: ["Marathi", "Hindi", "English"],
  food: {
    breakfast: "Poha",
    lunch: "Rice",
    dinner: "Roti",
  },
};

console.log(obj.name);
const { name, age, city } = obj; //destructuring
console.log(name);
console.log(age);
console.log(city);
const { city: c } = obj; //renaming during destructuring
console.log(c);
obj.city = "Mumbai";
console.log("c: ", c); //Pune
console.log(obj.city); //original object remains unchanged

