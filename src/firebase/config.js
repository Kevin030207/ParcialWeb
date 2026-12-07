import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Configuracion del proyecto Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDKb3_WdI9Z4usCH_bILog5GQ3pPm7m1G8",
  authDomain: "controlasistencia-223d6.firebaseapp.com",
  projectId: "controlasistencia-223d6",
  storageBucket: "controlasistencia-223d6.firebasestorage.app",
  messagingSenderId: "346054877647",
  appId: "1:346054877647:web:0b1a401c46227255bdb2ba",
  measurementId: "G-TCKCBK0GP2"
};

// Inicializar Firebase
const app = initializeApp(firebaseConfig);

// Obtener la base de datos
export const db = getFirestore(app);