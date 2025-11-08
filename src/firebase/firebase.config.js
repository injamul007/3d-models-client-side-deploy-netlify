// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDU6fC7x62EC-JcTpBhFxVJlfn9HbtYduI",
  authDomain: "react-firebase-auth-integrason.firebaseapp.com",
  projectId: "react-firebase-auth-integrason",
  storageBucket: "react-firebase-auth-integrason.firebasestorage.app",
  messagingSenderId: "1009839810587",
  appId: "1:1009839810587:web:ce53fc893a1ab844deb0be"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);