import { auth } from "./firebase.js";

import {
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const resetPasswordButton = document.getElementById("resetPasswordButton");

resetPasswordButton.addEventListener("click", async function () {

    const email = document.getElementById("reset-email").value.trim();

    if (!email) {
        alert("Please enter your email address.");
        return;
    }

    try {

        await sendPasswordResetEmail(auth, email);

        alert("If an account exists with this email address, a password reset email has been sent.");

    } catch (error) {

        console.error(error);

        if (error.code === "auth/user-not-found") {
            alert("If an account exists with this email address, a password reset email has been sent.");
        } 
        else if (error.code === "auth/invalid-email") {
            alert("Please enter a valid email address.");
        } 
        else {
            alert("Something went wrong. Please try again.");
        }

    }

});
