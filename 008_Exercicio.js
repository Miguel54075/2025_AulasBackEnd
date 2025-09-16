const prompt = require("prompt-sync")();

const Usuario = prompt("Qual o seu nome de usuário: ");
const Senha = prompt("Qual a sua senha: ");

if (Senha != "123") {
    console.log("Senha incorreta!");
} else {
    console.log("Senha Correta!");
}

if (Usuario == "Miguel" && Senha == 123) {
    console.log("Usuario Logado!");
} else {
    console.log("Usuario Não Logado!");
}