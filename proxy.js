
var obj = {
  name: "",
  address: "",
  age: 25,
};


var handler = {
  get(target, prop) {
    if (prop in target) {
      return target[prop];
    } else {
      throw ` Property "${prop}" does not exist.`;
    }
  },
  set(target, prop, value) {

    if (!(target.hasOwnProperty(prop))) {
      throw ` Cannot add new property "${prop}". Only (name, address, age) are allowed.`;
    }

    if (prop === "name") {

      if (typeof value === "string" && value.length === 7) {
        target[prop] = value;
      } else {
        throw " Must be a string of exactly 7 characters.";
      }
    } else if (prop === "address") {

      if (typeof value === "string") {
        target[prop] = value;
      } else {
        throw "Invalid Address: Must be a string.";
      }
    } else if (prop === "age") {

      if (typeof value === "number" && value >= 25 && value <= 60) {
        target[prop] = value;
      } else {
        throw "Invalid Age: Must be a number between 25 and 60.";
      }
    }

    return true;
  },
};
const objProxy = new Proxy(obj, handler);

objProxy.name = "jehankk";
console.log(objProxy.name);
// objProxy.name = "Ali";
// console.log(objProxy.name);
objProxy.age = 30;
console.log(objProxy.age);


objProxy.address = "Cairo, Egypt";
console.log(objProxy.address);
objProxy.email = "geej@jksk.com";

