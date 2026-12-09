import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


const saveButton =
    document.getElementById("saveButton");


onAuthStateChanged(auth, async function (user) {

    if (user) {

        const userReference =
            doc(db, "users", user.uid);

        const userDoc =
            await getDoc(userReference);

        const userData =
            userDoc.data();


        // Load current name

        document.getElementById("fullName").value =
            userData.fullName || "";


        // Save profile

        saveButton.addEventListener("click", async function () {

            const fullName =
                document.getElementById("fullName").value;


            await updateDoc(userReference, {

                fullName: fullName

            });


            alert("Profile updated successfully!");

        });

    }

});