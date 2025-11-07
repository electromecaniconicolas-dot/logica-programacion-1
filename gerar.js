const prompt = require("prompt-sync")();

let num = prompt("ingrese el primer numero, " );
let num2 = prompt ("ingrese el seguundo numero, ");
let num3 = prompt ("ingrese el tercer numero, ");
 
const numeros = [num, num2, num3];
const acendente = [...numeros].sort((a, b)=>a-b);
const desendente = [...numeros].sort((a, b)=> b-a);

console.log ("orden acedente", acendente);
console.log ("odrden desendente", desendente);
