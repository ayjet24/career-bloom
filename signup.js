import { auth, db } from "./firebase.js";

import {
    createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

const signupForm = document.getElementById("signupForm");

signupForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    // Check all fields are filled in
    if (!fullName || !email || !password || !confirmPassword) {
        alert("Please complete all fields.");
        return;
    }

    // Check passwords match
    if (password !== confirmPassword) {
        alert("Passwords do not match.");
        return;
    }

    // Check password length
    if (password.length < 8) {
        alert("Password must be at least 8 characters long.");
        return;
    }

    createUserWithEmailAndPassword(auth, email, password)

        .then(async function (userCredential) {

    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
        fullName: fullName,
        email: email,
        createdAt: new Date(),
        questionnaireCompleted: false,
        careerMatches: [],
        bookmarkedCareers: []
    });

    alert("Account created successfully!");
    window.location.href = "register.html"

    console.log(user);

})

        .catch(function (error) {

    switch (error.code) {

        case "auth/email-already-in-use":
            alert("This email address is already registered.");
            break;

        case "auth/invalid-email":
            alert("Please enter a valid email address.");
            break;

        case "auth/weak-password":
            alert("Password is too weak.");
            break;

        default:
            alert("Something went wrong. Please try again.");
    }

});

});