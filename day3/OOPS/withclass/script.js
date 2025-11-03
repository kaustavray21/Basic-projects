class Person {
  constructor(fname, age) {
    this.fname = fname;
    this.age = age;
  }
  greet() {
    console.log("Hello " + this.fname + ". Your age is " + this.age);
  }
}

const my_name = new Person("Ricky", 24);
my_name.greet();

const vimal = new Person("Vimal", 27);

vimal.greet();
