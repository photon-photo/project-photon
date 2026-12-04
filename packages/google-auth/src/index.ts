// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: "project-photon-650e0.firebaseapp.com",
  projectId: "project-photon-650e0",
  storageBucket: "project-photon-650e0.firebasestorage.app",
  messagingSenderId: "779272485060",
  appId: "1:779272485060:web:0bb68d34cc52af67ddf191",
  measurementId: "G-0V0XR5EMEG", //optional
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app);

export { app, analytics, auth };
