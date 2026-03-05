const senha = "B4D1sdg5*35$"
let tentativas = 0;
while (tentativas < 3) {
    let senha_user = prompt("Digite sua senha");
    if (senha_user === senha) {
        alert("Senha certa");
        break;
    } else {
        tentativas++;

        if (tentativas == 3) {
            alert("Conta bloqueada");
        } else {
            alert("Senha incorreta. Tente novamente")
        }
    }
}

