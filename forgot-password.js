import { auth } from "./firebase.js";

import {
    sendPasswordResetEmail
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const forgotPasswordForm = document.getElementById("forgotPasswordForm");

forgotPasswordForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!email) {
    alert("Please enter your email address.");
    return;
}

    sendPasswordResetEmail(auth, email)

    .then(function () {

        alert("If an account exists with this email address, a password reset email has been sent.");

        window.location.href = "login.html";

    })

    .catch(function (error) {

        if (error.code === "auth/invalid-email") {

            alert("Please enter a valid email address.");

        } else {

            alert("Unable to send the reset email. Please try again.");

        }

    });

});
