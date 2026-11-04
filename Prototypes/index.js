console.log("Prototypes")

// Everything in Javascript is an Object

// let obj = {
//     name:"Prinshu",
//     age:25
// }

// Object.prototype and obj.__proto__ show object prototypes
//Note: every variables in JS is an object

// let num = 10;

// let name = "Prinshu"

// let bool =true;

// Function is also object in js
// Function in have object and function as prototype 
// function add(a,b){
//     return a+b
// }

// console.log(add(2,3))


// Prototype Chaining
// If already have created  toString() method in object then when we did person.toString() then it will use object method
// otherwise it will use prototype toString method

let person = {
  name: "Piyush Agarwal",
  age: 25,
    toString: () => {
      console.log("converts to string");
    },
};

let additional = {
  name: "Piyush",
  username: "RoadsideCoder",
  alias: function () {
    console.log(`${this.name} is also known as ${this.username}`);
  },
};

person.__proto__ = additional;
console.log(person.alias());
