//npm install prompt sync
//Wildan Julian Putra X PPLG 2
let a = 8.3;
let c = "3.2";
let b = parseFloat(c);

let tambah = (a + b).toFixed(2);
let kurang = (a - b).toFixed(2);
let kali = (a * b).toFixed(2);
let bagi = (a / b).toFixed(5);

let aInt = parseInt(a);
let bInt = parseInt(b);
let mod = aInt % bInt;


console.log(`${a} + ${b} = ${tambah}`);
console.log(`${a} - ${b} = ${kurang}`);
console.log(`${a} x ${b} = ${kali}`);
console.log(`${a} / ${b} = ${bagi}`);
console.log(`${aInt} % ${bInt} = ${mod}`);