const prompt = require("prompt-sync")();
const idade = 16;

prompt("Qual a sua idade: ");
if (idade >= 18) {
    console.log("Adulto");
}
if (idade = 12 < 18) {
    console.log("Adolescente");
} else if (idade = 1 <= 12) {
    console.log("Criança");
} else {
    console.log("Bebe");
}