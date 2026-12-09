import { auth } from "./firebase.js";

import {
    signOut
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

const logoutButton = document.getElementById("logoutButton");

logoutButton.addEventListener("click", function () {

    signOut(auth)

        .then(function () {

            window.location.href = "index.html";

        })

        .catch(function () {

            alert("Unable to log out.");

        });

});