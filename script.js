function copiarSenha() {
    const senha = document.getElementById("senha").value;

    navigator.clipboard.writeText(senha);

    alert("Senha copiada com sucesso!");
}function classificar() {
    let idade = Number(document.getElementById("idade").value);
    let resultado = document.getElementById("resultado");
    let barra = document.getElementById("barra");

    if (idade < 0 || document.getElementById("idade").value === "") {
        resultado.innerHTML = "Idade inválida";
        barra.style.backgroundColor = "gray";
    } 
    else if (idade < 12) {
        resultado.innerHTML = "Criança";
        barra.style.backgroundColor = "green";
    } 
    else if (idade < 18) {
        resultado.innerHTML = "Adolescente";
        barra.style.backgroundColor = "yellow";
    } 
    else {
        resultado.innerHTML = "Adulto";
        barra.style.backgroundColor = "blue";
    }
}const simbolos = "@#$%&*!";

if (document.getElementById("simbolos").checked) {
    caracteres += simbolos;
}function verificarTamanho() {
    const botao = document.getElementById("gerarSenha");

    if (tamanhoSenha < 6) {
        botao.disabled = true;
    } else {
        botao.disabled = false;
    }
}

function aumentaTamanho() {
    tamanhoSenha++;
    verificarTamanho();
}

function diminuiTamanho() {
    tamanhoSenha--;
    verificarTamanho();
}
const letrasMaiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const letrasMinusculas = "abcdefghijklmnopqrstuvwxyz";

const letras = letrasMaiusculas + letrasMinusculas;

let senha = "";

for (let i = 0; i < tamanhoSenha; i++) {
    const numeroAleatorio = Math.floor(Math.random() * letras.length);
    senha += letras[numeroAleatorio];
}

document.getElementById("senha").value = senha;
