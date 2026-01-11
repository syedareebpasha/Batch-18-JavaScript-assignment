function make_sandwich(...items) {
  console.log("Sandwich items:");
  items.forEach(item => console.log(`- ${item}`));
}

make_sandwich("Cheese", "Chicken");
make_sandwich("Egg", "Mayo", "Cheese");