function make_great(list) {
  for (let i = 0; i < list.length; i++) {
    list[i] = "Great " + list[i];
  }
}

make_great(magicians);
show_magicians(magicians);