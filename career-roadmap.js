import { auth, db } from "./firebase.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

onAuthStateChanged(auth, async function (user) {
    if (!user) {
        window.location.href = "login.html";
        return;
    }

    try {
        const userReference = doc(db, "users", user.uid);
        const userDoc = await getDoc(userReference);

        if (!userDoc.exists()) {
            console.error("User document not found.");
            return;
        }

        const userData = userDoc.data();
        const careerId = userData.selectedCareer;

        if (!careerId) {
            document.getElementById("roadmapTitle").textContent =
                "No Career Selected";

            document.getElementById("roadmapCareer").textContent =
                "Please select a career first.";

            return;
        }

        const careerDoc = await getDoc(
            doc(db, "careers", careerId)
        );

        if (!careerDoc.exists()) {
            console.error("Career not found:", careerId);
            return;
        }

        const career = careerDoc.data();

        // Career information
        document.getElementById("roadmapTitle").textContent =
            career.title || "Career Roadmap";

        document.getElementById("roadmapCareer").textContent =
            career.title || "";

        document.getElementById("roadmapSalary").textContent =
            career.salary || "Not specified";

        document.getElementById("roadmapEstimatedTime").textContent =
            career.estimatedTime || "Not specified";

        // Read-only educational and career stages
        const roadmap = document.getElementById("careerActivities");
        roadmap.innerHTML = "";

        const stages = career.roadmap || [];

        stages.forEach(function (stage, index) {
            roadmap.innerHTML += `
                <div class="roadmap-activity">
                    <h3>${index + 1}. ${stage}</h3>
                </div>
            `;

            if (index < stages.length - 1) {
                roadmap.innerHTML += `
                    <p class="roadmap-arrow">↓</p>
                `;
            }
        });

        // Progress comes from completed Career Details activities
        const activities = career.activities || [];
        const completedActivities = userData.completedActivities || [];

        let completed = 0;

        activities.forEach(function (activity, index) {
            const activityId = careerId + "-activity-" + index;

            if (completedActivities.includes(activityId)) {
                completed++;
            }
        });

        const percentage = activities.length > 0
            ? Math.round((completed / activities.length) * 100)
            : 0;

        document.getElementById("roadmapProgress").textContent =
            percentage + "%";

        // Skills to learn
        const skillsList = document.getElementById("skillsToLearn");
        skillsList.innerHTML = "";

        (career.skillsToLearn || []).forEach(function (skill) {
            skillsList.innerHTML += `
                <li>
                    <i class="fa-solid fa-check"></i>
                    ${skill}
                </li>
            `;
        });

        // Recommended certifications
        const certificationsList =
            document.getElementById("careerCertifications");

        certificationsList.innerHTML = "";

        (career.certifications || []).forEach(function (certificate) {
            certificationsList.innerHTML += `
                <li>
                    <i class="fa-solid fa-award"></i>
                    ${certificate}
                </li>
            `;
        });

        // Next recommended action
        document.getElementById("nextAction").textContent =
            career.nextAction || "";

    } catch (error) {
        console.error("Error loading Career Roadmap:", error);
    }
});