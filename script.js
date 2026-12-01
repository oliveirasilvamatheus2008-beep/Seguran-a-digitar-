const simbolos = "@#$%&*!";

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
