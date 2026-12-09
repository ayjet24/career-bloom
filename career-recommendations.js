import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


const careerContainer =
    document.getElementById("careerContainer");


// Calculate career match

function calculateMatch(user, career) {

    let matches = 0;
    let total = 0;

    const userInterests = user.interests || [];
    const userSkills = user.skills || [];
    const userGoals = user.goals || [];

    const careerInterests = career.interests || [];
    const careerSkills = career.skills || [];
    const careerGoals = career.goals || [];


    userInterests.forEach(item => {

        total++;

        if (careerInterests.includes(item)) {
            matches++;
        }

    });


    userSkills.forEach(item => {

        total++;

        if (careerSkills.includes(item)) {
            matches++;
        }

    });


    userGoals.forEach(item => {

        total++;

        if (careerGoals.includes(item)) {
            matches++;
        }

    });


    if (total === 0) {
        return 0;
    }


    return Math.round((matches / total) * 100);

}


// Select career

async function selectCareer(user, careerId) {

    await updateDoc(
        doc(db, "users", user.uid),
        {
            selectedCareer: careerId
        }
    );

    window.location.href =
        "career-details.html?id=" + careerId;

}


// Load careers

async function loadCareers(user) {

    const userDoc =
        await getDoc(
            doc(db, "users", user.uid)
        );


    if (!userDoc.exists()) {
        return;
    }


    const userData =
        userDoc.data();


    const careersSnapshot =
        await getDocs(
            collection(db, "careers")
        );


    const careers = [];


    careersSnapshot.forEach(function (careerDoc) {

        const career =
            careerDoc.data();


        careers.push({

            id: careerDoc.id,

            title: career.title,

            description: career.description,

            salary: career.salary,

            education: career.education,

            match: calculateMatch(
                userData,
                career
            )

        });

    });


    // Sort careers by highest match

    careers.sort(function (a, b) {

        return b.match - a.match;

    });


    // Top career

    const topCareer = careers[0];


    if (topCareer) {

        document.getElementById("topCareerTitle").textContent =
            topCareer.title;

        document.getElementById("topCareerMatch").textContent =
            topCareer.match;

        document.getElementById("topCareerSalary").textContent =
            topCareer.salary;

        document.getElementById("topCareerEducation").textContent =
            topCareer.education;


        document.getElementById("selectCareerButton")
            .addEventListener("click", function () {

                selectCareer(
                    user,
                    topCareer.id
                );

            });

    }


    // Other recommended careers

    careerContainer.innerHTML = "";


    for (let i = 1; i < 4 && i < careers.length; i++) {

        const career =
            careers[i];


        careerContainer.innerHTML += `

            <div class="career-card">

                <h3>${career.title}</h3>

                <p>

                    <strong>Match Score:</strong>
                    ${career.match}%

                </p>

                <p>

                    <strong>Salary:</strong>
                    ${career.salary}

                </p>

                <p>

                    ${career.description}

                </p>

                <button
                    class="career-btn"
                    data-career="${career.id}">

                    View Career Details

                </button>

            </div>

        `;

    }


    // Add buttons to other careers

    const buttons =
        document.querySelectorAll("[data-career]");


    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            selectCareer(
                user,
                button.getAttribute("data-career")
            );

        });

    });

}


// Check logged-in user

onAuthStateChanged(auth, function (user) {

    if (user) {

        loadCareers(user);

    }

});