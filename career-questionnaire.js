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
    document.getElementById("saveQuestionnaireButton");


onAuthStateChanged(auth, async function (user) {

    if (user) {

        const userReference =
            doc(db, "users", user.uid);

        const userDoc =
            await getDoc(userReference);

        const userData =
            userDoc.data();

        console.log(userData);


        // Education

        document.getElementById("education").value =
            userData.education;


        // Budget

        document.getElementById("budget").value =
            userData.budget;


        // Time Available

        document.getElementById("timeAvailable").value =
            userData.timeAvailable;


        // Study Mode

        const studyRadio =
            document.querySelector(
                `input[name="study"][value="${userData.studyMode}"]`
            );

        if (studyRadio) {

            studyRadio.checked = true;

        }


        // Work Mode

        const workRadio =
            document.querySelector(
                `input[name="work"][value="${userData.workMode}"]`
            );

        if (workRadio) {

            workRadio.checked = true;

        }


        // Interests

        const interestCheckboxes =
            document.getElementsByName("interests");

        interestCheckboxes.forEach(function (checkbox) {

            if (userData.interests.includes(checkbox.value)) {

                checkbox.checked = true;

            }

        });


        // Skills

        const skillCheckboxes =
            document.getElementsByName("skills");

        skillCheckboxes.forEach(function (checkbox) {

            if (userData.skills.includes(checkbox.value)) {

                checkbox.checked = true;

            }

        });


        // Goals

        const goalCheckboxes =
            document.getElementsByName("goals");

        goalCheckboxes.forEach(function (checkbox) {

            if (userData.goals.includes(checkbox.value)) {

                checkbox.checked = true;

            }

        });

        saveButton.addEventListener("click", function () {

    const education =
        document.getElementById("education").value;

    const budget =
        document.getElementById("budget").value;

    const timeAvailable =
        document.getElementById("timeAvailable").value;

        const studyMode =
            document.querySelector('input[name="study"]:checked')?.value || "";

        const workMode =
            document.querySelector('input[name="work"]:checked')?.value || "";


    let interests = [];

    let skills = [];

    let goals = [];


    const interestCheckboxes =
        document.getElementsByName("interests");

    interestCheckboxes.forEach(function (checkbox) {

        if (checkbox.checked) {

            interests.push(checkbox.value);

        }

    });


    const skillCheckboxes =
        document.getElementsByName("skills");

    skillCheckboxes.forEach(function (checkbox) {

        if (checkbox.checked) {

            skills.push(checkbox.value);

        }

    });


    const goalCheckboxes =
        document.getElementsByName("goals");

    goalCheckboxes.forEach(function (checkbox) {

        if (checkbox.checked) {

            goals.push(checkbox.value);

        }

    });

    updateDoc(userReference, {

    education: education,

    budget: budget,

    timeAvailable: timeAvailable,

    studyMode: studyMode,

    workMode: workMode,

    interests: interests,

    skills: skills,

    goals: goals

});

alert("Career preferences updated successfully!");


    }); 

}      

});    