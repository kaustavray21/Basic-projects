const person = {
  fname: "John", // Properties
  age: "14",
  // Methods
  greet() {
    console.log("Hello " + this.fname + ". Your age is " + this.age);
  },
};

person.greet();

const car = {
  color: "red",

  brake() {
    console.log("The car is braking");
  },

  start() {
    console.log("The car has started");
  },

  getColor() {
    console.log("the car color is " + this.color);
  },
};

car.start();
car.getColor();
