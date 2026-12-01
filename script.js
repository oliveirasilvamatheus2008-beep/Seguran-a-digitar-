function verificarTamanho() {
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
