import { auth, db } from "./firebase.js";

import {
    collection,
    getDocs,
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";


const careerContainer =
    document.getElementById("careerContainer");


async function loadCareers(user) {

    const userDoc =
        await getDoc(doc(db, "users", user.uid));

    const userData =
        userDoc.data();


    // Get all careers from Firestore

    const careersSnapshot =
        await getDocs(collection(db, "careers"));

    const careers = [];

    careersSnapshot.forEach(function (doc) {

        const career = doc.data();

        careers.push({
    id: doc.id,
    title: career.title,
    description: career.description,
    salary: career.salary,
    category: career.category,
    interests: career.interests,
    skills: career.skills,
    goals: career.goals
});

    });


    // Send user information and careers to Gemini

    const response =
        await fetch("https://careerbloom-backend.onrender.com/recommend-careers", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                user: userData,
                careers: careers

            })

        });


    const recommendations =
        await response.json();


    careerContainer.innerHTML = "";


    // Display the 3 AI recommendations

    recommendations.forEach(function (recommendation) {

        const career =
            careers.find(function (career) {

                return career.id === recommendation.id;

            });


        if (career) {

            careerContainer.innerHTML += `

                <div class="recommendation-card">

                    <i class="fa-solid fa-briefcase"></i>

                    <h3>${career.title}</h3>

                    <p>${career.description}</p>

                    <p>
                        <strong>Salary:</strong>
                        ${career.salary}
                    </p>

                    <p>
                        <strong>AI Match:</strong>
                        ${recommendation.match}%
                    </p>

                    <p>
                        ${recommendation.reason}
                    </p>

                    <button onclick="viewCareer('${career.id}')">
                        View Career
                    </button>

                </div>

            `;

        }

    });

}


function viewCareer(careerId) {

    window.location.href =
        "career-details.html?id=" + careerId;

}


window.viewCareer = viewCareer;


onAuthStateChanged(auth, function (user) {

    if (user) {

        loadCareers(user);

    }

});