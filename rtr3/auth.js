import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
    GoogleAuthProvider,
    signOut
} from "https://www.gstatic.com/firebasejs/9.10.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/9.10.0/firebase-firestore.js";
import { auth, db } from './firebase-config.js';

const handleAuthError = (error, errorElement) => {
    const errorCode = error.code;
    let message = "An unknown error occurred.";

    switch (errorCode) {
        case 'auth/user-not-found':
            message = "No account found with this email. Please register.";
            break;
        case 'auth/wrong-password':
            message = "Incorrect password. Please try again.";
            break;
        case 'auth/email-already-in-use':
            message = "This email is already registered. Please login.";
            break;
        case 'auth/weak-password':
            message = "Password is too weak. It should be at least 6 characters.";
            break;
        default:
            message = error.message;
            break;
    }
    errorElement.textContent = message;
};

// --- Register New User ---
window.registerUser = async (event) => {
    event.preventDefault();
    const errorElement = document.getElementById('error');
    const successElement = document.getElementById('successMessage');
    errorElement.textContent = '';
    
    const firstName = document.getElementById("firstName").value;
    const lastName = document.getElementById("lastName").value;
    const phone = document.getElementById("phone").value;
    const urn = document.getElementById("urn").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Save extra user info to Firestore
        await setDoc(doc(db, "users", user.uid), {
            firstName,
            lastName,
            phone,
            urn,
            email,
            createdAt: new Date()
        });
        
        successElement.style.display = 'block';
        setTimeout(() => {
            window.location.href = "members.html";
        }, 2000);

    } catch (error) {
        handleAuthError(error, errorElement);
    }
};

// --- Login Existing User ---
window.loginUser = async (event) => {
    event.preventDefault();
    const errorElement = document.getElementById('error');
    errorElement.textContent = '';

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    try {
        await signInWithEmailAndPassword(auth, email, password);
        window.location.href = "members.html";
    } catch (error) {
        handleAuthError(error, errorElement);
    }
};

// --- Sign in with Google ---
window.loginWithGoogle = async () => {
    const provider = new GoogleAuthProvider();
    const errorElement = document.getElementById('error');
    errorElement.textContent = '';

    try {
        await signInWithPopup(auth, provider);
        window.location.href = "members.html";
    } catch (error) {
        handleAuthError(error, errorElement);
    }
};

// --- Logout User ---
window.logoutUser = async () => {
    try {
        await signOut(auth);
        window.location.href = "index.html";
    } catch (error) {
        console.error("Error signing out: ", error);
        alert("Could not log out. Please try again.");
    }
};
