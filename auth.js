import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


onAuthStateChanged(auth, async function (user) {

    if (!user) {

        window.location.href = "login.html";
        return;

    }


    const userDoc =
        await getDoc(doc(db, "users", user.uid));


    if (!userDoc.exists()) {

        window.location.href = "login.html";
        return;

    }


    const userData =
        userDoc.data();


    if (!userData.questionnaireCompleted) {

        window.location.href = "register.html";
        return;

    }

});