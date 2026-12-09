import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

onAuthStateChanged(auth, async function (user) {

    if (user) {

        const userDoc = await getDoc(doc(db, "users", user.uid));

        if (!userDoc.exists()) {
    console.error("User profile not found.");
    return;
}

        const userData = userDoc.data();

        console.log(userData);

        document.getElementById("profileName").textContent = userData.fullName;

        document.getElementById("profileEmail").textContent = userData.email;

        document.getElementById("accountName").textContent = userData.fullName;

        document.getElementById("accountEmail").textContent = userData.email;

        document.getElementById("profileEducation").textContent = userData.education;

        document.getElementById("profileStudyMode").textContent = userData.studyMode;

        document.getElementById("profileWorkMode").textContent = userData.workMode;

        document.getElementById("profileBudget").textContent = userData.budget;

        document.getElementById("profileTimeAvailable").textContent = userData.timeAvailable;   

        document.getElementById("profileInterests").textContent =
    (userData.interests || []).join(", ");

document.getElementById("profileSkills").textContent =
    (userData.skills || []).join(", ");

document.getElementById("profileGoals").textContent =
    (userData.goals || []).join(", ");
    }

});
