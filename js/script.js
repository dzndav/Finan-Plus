import {
    getAuth,
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { app } from "./firebase.js";

const auth = getAuth(app);

const form = document.getElementById("formLogin")
const email = document.getElementById("email")
const senha = document.getElementById("senha")
const mostrarSenha = document.getElementById("mostrarSenha");
const entar = document.getElementById("Entrar")
const mensagem = document.getElementById("mensagem")


// Mostrar ou ocultar a senha

mostrarSenha.addEventListener("click", function () {

    const estaOculta = senha.type === "password";

    senha.type = estaOculta ? "text" : "password";

    mostrarSenha.setAttribute(
        "aria-label",
        estaOculta ? "Ocultar senha" : "Mostrar senha"
    );
});

//validaçao de email
function validarEmail(email) {

    const formato = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return formato.test(email);

}

// Botão de entrar no app
form.addEventListener("submit", async function (event) {

    event.preventDefault();

    // Limpa os erros anteriores
    email.classList.remove("campo-erro");
    senha.classList.remove("campo-erro");

    let erro = false;

    if (email.value.trim() === "") {
        email.classList.add("campo-erro");
        erro = true;
    }

    if (senha.value.trim() === "") {
        senha.classList.add("campo-erro");
        erro = true;
    } else if (!validarEmail(email.value.trim())) {

        email.classList.add("campo-erro");

        erro = true;
    }

    if (erro) {

        if (email.value.trim() === "" && senha.value.trim() === "") {
            mensagem.textContent = "⚠️ Preencha seu e-mail e sua senha!";
        } else if (email.value.trim() === "") {
            mensagem.textContent = "⚠️ Digite seu e-mail!";
        } else if (!validarEmail(email.value.trim())) {
            mensagen.textContent = "⚠️ digite um email valido!"
        } else {
            mensagem.textContent = "⚠️ Digite sua senha!";
        }

        mensagem.classList.add("visivel");

    } else {

    mensagem.classList.remove("visivel");

    try {

        await signInWithEmailAndPassword(
            auth,
            email.value.trim(),
            senha.value
        );

        window.location.href = "/finan-plus/pages/geral.html";

    } catch (erro) {

        console.error(erro);

        mensagem.textContent = "E-mail ou senha incorretos!";
        mensagem.classList.add("visivel");

    }

}

});


email.addEventListener("input", function () {
    if (email.value.trim() !== "") {
        email.classList.remove("campo-erro");
    }
});

senha.addEventListener("input", function () {
    if (senha.value.trim() !== "") {
        senha.classList.remove("campo-erro");
    }
});