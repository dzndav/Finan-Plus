import { getAuth, signOut } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { app } from "./firebase.js";

const auth = getAuth(app);

const btnSair = document.getElementById("btnSair");

btnSair.addEventListener("click", async (event) => {
    event.preventDefault();

    try {
        await signOut(auth);

        window.location.href = "/finan-plus/index.html";

    } catch (erro) {
        console.error("Erro ao sair:", erro);
    }
});

const nome = localStorage.getItem("nomeUsuario");

document.getElementById("saudacao").textContent = nome