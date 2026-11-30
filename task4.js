const car = {};

car.model = "Volga";
car.speed = 3;
car.run = function () {
  console.log(`${this.model} їде зі швидкістю ${this.speed}`);
};
car.stop = function () {
  console.log(`${this.model} зупинилася`);
};
car.run();
car.stop();
