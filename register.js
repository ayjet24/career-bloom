import { auth, db } from "./firebase.js";

import {
    doc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

console.log("register.js loaded");

const questionnaireForm = document.getElementById("questionnaireForm");

questionnaireForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    console.log("Submit button clicked");

    const user = auth.currentUser;

    if (!user) {
        alert("No user is currently logged in.");
        return;
    }

    // Education
    const education =
        document.querySelector('input[name="education"]:checked')?.value || "";

    // Career areas
    const categories =
        Array.from(
            document.querySelectorAll('input[name="category"]:checked')
        ).map(function (category) {
            return category.value;
        });

    // Skills
    const skills =
        Array.from(
            document.querySelectorAll('input[name="skills"]:checked')
        ).map(function (skill) {
            return skill.value;
        });

    // Career goals
    const goals =
        Array.from(
            document.querySelectorAll('input[name="goals"]:checked')
        ).map(function (goal) {
            return goal.value;
        });

    // Optional questions
    const budget =
        document.querySelector('select[name="budget"]')?.value || "";

    const timeAvailable =
        document.querySelector('select[name="timeAvailable"]')?.value || "";

    const studyMode =
        document.querySelector('input[name="study"]:checked')?.value || "";

    const workMode =
        document.querySelector('input[name="work"]:checked')?.value || "";


    // REQUIRED QUESTIONS

    if (!education) {
        alert("Please select your education level.");
        return;
    }

    if (categories.length === 0) {
        alert("Please select at least one career area.");
        return;
    }

    if (skills.length === 0) {
        alert("Please select at least one skill.");
        return;
    }

    if (goals.length === 0) {
        alert("Please select at least one career goal.");
        return;
    }


    // SAVE QUESTIONNAIRE

    try {

        await setDoc(
            doc(db, "users", user.uid),
            {
                education: education,
                categories: categories,
                interests: categories,
                skills: skills,
                goals: goals,
                budget: budget,
                timeAvailable: timeAvailable,
                studyMode: studyMode,
                workMode: workMode,
                questionnaireCompleted: true
            },
            {
                merge: true
            }
        );

        console.log("Questionnaire saved successfully.");

        alert("Welcome to CareerBloom AI! 🌱 Your registration was successful.");

        window.location.href = "dashboard.html";

    } catch (error) {

        console.error("Questionnaire save error:", error);

        alert(
            "Something went wrong while saving your questionnaire. Please try again."
        );
    }
});