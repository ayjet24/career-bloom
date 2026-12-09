import { auth } from "./firebase.js";

import {
    signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)

        .then(function (userCredential) {

            alert("Login successful!");

            window.location.href = "dashboard.html";

        })

        .catch(function (error) {

            switch (error.code) {

                case "auth/invalid-credential":
                    alert("Incorrect email or password.");
                    break;

                case "auth/invalid-email":
                    alert("Please enter a valid email address.");
                    break;

                default:
                    alert("Something went wrong. Please try again.");
            }

        });

});