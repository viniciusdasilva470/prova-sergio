function validarSenha(senha){
    let regex = /^(?=.*[A-Z]).{8,}$/;
    return regex.test(senha);
}

function entrar(){

    let email = document.getElementById("email").value;
    let senha = document.getElementById("senha").value;
    let erro = document.getElementById("erro");

    erro.style.color = "red";
    erro.textContent = "";

    if(email === "" || senha === ""){
        erro.textContent = "Preencha todos os campos.";
        return;
    }

    if(!email.includes("@")){
        erro.textContent = "E-mail inválido.";
        return;
    }

    if(!validarSenha(senha)){
        erro.textContent =
        "Senha deve ter no mínimo 8 caracteres e uma letra maiúscula.";
        return;
    }

    document.getElementById("email").value = "";
    document.getElementById("senha").value = "";

    erro.style.color = "green";
    erro.textContent = "Login realizado com sucesso!";
}

function salvar(){

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("emailCad").value;
    let telefone = document.getElementById("telefone").value;
    let cidade = document.getElementById("cidade").value;
    let estado = document.getElementById("estado").value;
    let pais = document.getElementById("pais").value;

    let senha = document.getElementById("senhaCad").value;
    let confirmar = document.getElementById("confirmar").value;

    let erro = document.getElementById("erroCadastro");

    erro.style.color = "red";
    erro.textContent = "";

    if(nome === "" || email === "" || telefone === "" ||
       cidade === "" || estado === "" || pais === ""){
        erro.textContent = "Preencha todos os campos obrigatórios.";
        return;
    }

    if(!email.includes("@")){
        erro.textContent = "E-mail inválido.";
        return;
    }

    if(!validarSenha(senha)){
        erro.textContent =
        "Senha deve ter no mínimo 8 caracteres e uma letra maiúscula.";
        return;
    }

    if(senha !== confirmar){
        erro.textContent = "As senhas não coincidem.";
        return;
    }

    erro.style.color = "green";
    erro.textContent = "Inscrição salva com sucesso!";

    setTimeout(() => {
        window.location.href = "index.html";
    }, 2000);
}