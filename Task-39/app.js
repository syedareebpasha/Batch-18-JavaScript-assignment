let originalMagicians = ["Harry", "David", "Criss"];
let copiedMagicians = [...originalMagicians];

make_great(copiedMagicians);

console.log("Original:");
show_magicians(originalMagicians);

console.log("Modified:");
show_magicians(copiedMagicians);