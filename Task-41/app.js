function create_car(manufacturer, model, color, year) {
  return {
    manufacturer,
    model,
    color,
    year
  };
}

let car = create_car("Toyota", "Corolla", "Black", 2023);
console.log(car);