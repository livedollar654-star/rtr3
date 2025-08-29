// Import the functions you need from the SDKs you need
import { initializeApp } from "https://www.gstatic.com/firebasejs/9.10.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/9.10.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/9.10.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAHku0q2ernK0YRYyGpMqD36VFvtQWTLT0",
  authDomain: "rotaract-club-5ac1f.firebaseapp.com",
  projectId: "rotaract-club-5ac1f",
  storageBucket: "rotaract-club-5ac1f.appspot.com",
  messagingSenderId: "429027438921",
  appId: "1:429027438921:web:2158a30e1c8fe7abc82a98"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firebase services to be used in other files
export const auth = getAuth(app);
export const db = getFirestore(app);