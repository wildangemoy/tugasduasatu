//npm install prompt sync
//Wildan Julian Putra X PPLG 2
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Masukkan namamu: ", (name) => {
  console.log(`Apakabar ${name}?  Wish you luck!`);
  rl.close();
});