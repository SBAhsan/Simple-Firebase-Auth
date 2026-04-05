// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAtgxXpiFrm_XEV6cuENUJQSsU_SRlzuIM",
  authDomain: "simple-firebase-auth-ea46b.firebaseapp.com",
  projectId: "simple-firebase-auth-ea46b",
  storageBucket: "simple-firebase-auth-ea46b.firebasestorage.app",
  messagingSenderId: "1040218904079",
  appId: "1:1040218904079:web:ed7d8bf6beee0949e1b57a"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);