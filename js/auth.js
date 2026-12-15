
import {
    getAuth,
    createUserWithEmailAndPassword,
    updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { app } from "./firebase.js";

const auth = getAuth(app);

const formulario = document.getElementById("cadastroForm");
const nome = document.getElementById("nome").value;
const email = document.getElementById("email");
const senha = document.getElementById("senha");
const confirmarSenha = document.getElementById("confirmarSenha");
const mensagem = document.getElementById("mensagem");

// Validação do email
function validarEmail(emailDigitado) {
    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return formato.test(emailDigitado);
}

// Mostra erro embaixo do campo
function mostrarErro(campo, texto) {
    const container = campo.closest(".campo");
    const mensagemErro = container.querySelector(".mensagem-erro");

    mensagemErro.textContent = texto;
    mensagemErro.classList.add("visivel");

    campo.classList.add("campo-erro");
    campo.classList.remove("campo-correto");
}

// Remove erro do campo
function limparErro(campo) {
    const container = campo.closest(".campo");
    const mensagemErro = container.querySelector(".mensagem-erro");

    mensagemErro.textContent = "";
    mensagemErro.classList.remove("visivel");

    campo.classList.remove("campo-erro");
}

// Marca campo como correto
function campoCorreto(campo) {
    const container = campo.closest(".campo");
    const mensagemErro = container.querySelector(".mensagem-erro");

    mensagemErro.textContent = "";
    mensagemErro.classList.remove("visivel");

    campo.classList.remove("campo-erro");
    campo.classList.add("campo-correto");
}

// Limpa todos os erros
function limparErros() {
    [nome, email, senha, confirmarSenha].forEach(campo => {
        limparErro(campo);
        campo.classList.remove("campo-correto");
    });

    mensagem.textContent = "";
    mensagem.classList.remove("visivel");
}

// Verifica os campos enquanto o usuário digita
function verificarCampo(campo, valido, textoErro) {

    if (campo.value.trim() === "") {
        limparErro(campo);
        return;
    }

    if (valido) {
        campoCorreto(campo);
    } else {
        mostrarErro(campo, textoErro);
    }
}

// Cadastro do usuário
formulario.addEventListener("submit", async function (event) {

    event.preventDefault();

    limparErros();

    const nomeUsuario = nome.value.trim();
    const emailUsuario = email.value.trim();
    const senhaUsuario = senha.value;
    const confirmacao = confirmarSenha.value;

    localStorage.setItem("nomeUsuario", nome);

    let erro = false;

    // Validação do nome
    if (nomeUsuario === "") {
        mostrarErro(nome, "Digite seu nome!");
        erro = true;
    } else if (nomeUsuario.length < 2) {
        mostrarErro(nome, "Digite um nome válido!");
        erro = true;
    } else {
        campoCorreto(nome);
    }

    // Validação do email
    if (emailUsuario === "") {
        mostrarErro(email, "Digite seu e-mail!");
        erro = true;
    } else if (!validarEmail(emailUsuario)) {
        mostrarErro(email, "Digite um e-mail válido!");
        erro = true;
    } else {
        campoCorreto(email);
    }

    // Validação da senha
    if (senhaUsuario.trim() === "") {
        mostrarErro(senha, "Digite sua senha!");
        erro = true;
    } else if (senhaUsuario.length < 6) {
        mostrarErro(senha, "A senha precisa ter pelo menos 6 caracteres!");
        erro = true;
    } else {
        campoCorreto(senha);
    }

    // Validação da confirmação
    if (confirmacao.trim() === "") {
        mostrarErro(confirmarSenha, "Confirme sua senha!");
        erro = true;
    } else if (senhaUsuario !== confirmacao) {
        mostrarErro(confirmarSenha, "As senhas não são iguais!");
        erro = true;
    } else {
        campoCorreto(confirmarSenha);
    }

    // Impede o cadastro se existir algum erro
    if (erro) {
        return;
    }

    // Cadastro no Firebase
    try {

        const resultado = await createUserWithEmailAndPassword(
            auth,
            emailUsuario,
            senhaUsuario
        );

        // Salva o nome no perfil
        await updateProfile(resultado.user, {
            displayName: nomeUsuario
        });

        mensagem.textContent = "Conta criada com sucesso!";
        mensagem.classList.add("visivel");

        formulario.reset();

        limparErros();

        // Remove as cores dos campos após o cadastro
        [nome, email, senha, confirmarSenha].forEach(campo => {
            campo.classList.remove("campo-correto", "campo-erro");
        });

        mensagem.textContent = "Conta criada com sucesso!";
        mensagem.classList.add("visivel");

    } catch (erroFirebase) {

        console.error(erroFirebase);

        if (erroFirebase.code === "auth/email-already-in-use") {

            mostrarErro(email, "Este e-mail já está cadastrado!");

        } else if (erroFirebase.code === "auth/invalid-email") {

            mostrarErro(email, "Digite um e-mail válido!");

        } else if (erroFirebase.code === "auth/weak-password") {

            mostrarErro(senha, "Sua senha é muito fraca!");

        } else {

            mensagem.textContent = "Não foi possível criar sua conta. Tente novamente.";
            mensagem.classList.add("visivel");
        }
    }
});

// Verifica o nome enquanto digita
nome.addEventListener("input", function () {
    verificarCampo(
        nome,
        nome.value.trim().length >= 2,
        "Digite um nome válido!"
    );
});

// Verifica o email enquanto digita
email.addEventListener("input", function () {
    verificarCampo(
        email,
        validarEmail(email.value.trim()),
        "Digite um e-mail válido!"
    );
});

// Verifica a senha enquanto digita
senha.addEventListener("input", function () {

    verificarCampo(
        senha,
        senha.value.length >= 6,
        "A senha precisa ter pelo menos 6 caracteres!"
    );

    // Verifica novamente a confirmação
    if (confirmarSenha.value !== "") {
        verificarCampo(
            confirmarSenha,
            confirmarSenha.value === senha.value,
            "As senhas não são iguais!"
        );
    }
});

// Verifica a confirmação enquanto digita
confirmarSenha.addEventListener("input", function () {
    verificarCampo(
        confirmarSenha,
        confirmarSenha.value === senha.value &&
        confirmarSenha.value.length > 0,
        "As senhas não são iguais!"
    );
});


function cadastrado(){

}