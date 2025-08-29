import { onAuthStateChanged } from "https://www.gstatic.com/firebasejs/9.10.0/firebase-auth.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/9.10.0/firebase-firestore.js";
import { auth, db } from './firebase-config.js';

// Protect the members page
onAuthStateChanged(auth, (user) => {
    if (user) {
        // User is signed in, fetch and display members
        fetchMembers();
    } else {
        // User is not signed in, redirect to login page
        window.location.href = "login.html";
    }
});

// Fetch and display all members from Firestore
const fetchMembers = async () => {
    const membersContainer = document.getElementById('member-cards-container');
    try {
        const querySnapshot = await getDocs(collection(db, "users"));
        let membersHTML = '';

        if (querySnapshot.empty) {
            membersContainer.innerHTML = '<p>No members found.</p>';
            return;
        }

        querySnapshot.forEach((doc) => {
            const member = doc.data();
            const initial = member.firstName ? member.firstName.charAt(0).toUpperCase() : '?';
            
            membersHTML += `
                <div class="member-card">
                    <div class="placeholder-img">${initial}</div>
                    <h3>${member.firstName || 'N/A'} ${member.lastName || ''}</h3>
                    <p>${member.email}</p>
                </div>
            `;
        });

        membersContainer.innerHTML = membersHTML;

    } catch (error) {
        console.error("Error fetching members: ", error);
        membersContainer.innerHTML = '<p>Could not load member data. Please try again later.</p>';
    }
};
