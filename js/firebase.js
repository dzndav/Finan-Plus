
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

// Configuração do seu projeto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyD2lqRWfF2FHrApd0awtK3WbzVhQv-rD1E",
  authDomain: "finan-788d4.firebaseapp.com",
  projectId: "finan-788d4",
  storageBucket: "finan-788d4.firebasestorage.app",
  messagingSenderId: "314585387120",
  appId: "1:314585387120:web:171cdfe25167b9295e24b5"
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

console.log("Firebase conectado com sucesso!");

export { app };