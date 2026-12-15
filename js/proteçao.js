import { getAuth, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import { app } from "./firebase.js";

const auth = getAuth(app);

document.body.classList.add("bloqueado");

onAuthStateChanged(auth, (usuario) => {
    if (!usuario) {
        window.location.replace("/finan-plus/index.html");
    } else {
        document.body.classList.remove("bloqueado");
    }
});