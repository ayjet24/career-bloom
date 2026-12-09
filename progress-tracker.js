console.log("Progress Tracker JS loaded");
import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    doc,
    getDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


const careerGoal =
    document.getElementById("careerGoal");

const overallProgress =
    document.getElementById("overallProgress");

const roadmapCompleted =
    document.getElementById("roadmapCompleted");

const roadmapProgress =
    document.getElementById("roadmapProgress");

const completedMilestones =
    document.getElementById("completedMilestones");

const achievementsList =
    document.getElementById("achievementsList");

const nextGoal =
    document.getElementById("nextGoal");


onAuthStateChanged(auth, async function (user) {

    if (user) {

        const userDoc =
            await getDoc(doc(db, "users", user.uid));

        const userData =
            userDoc.data();

        const completedActivities =
            userData.completedActivities || [];

        const selectedCareer =
    userData.selectedCareer;

    console.log("Selected career:", selectedCareer);

if (!selectedCareer) {

    careerGoal.textContent =
        "No career selected";

    overallProgress.textContent =
        "0%";

    roadmapCompleted.textContent =
        "0 Activities";

    nextGoal.textContent =
        "Complete the career questionnaire and select a career.";

    return;

}

const careerDoc =
    await getDoc(
        doc(db, "careers", selectedCareer)
    );

if (!careerDoc.exists()) {

    careerGoal.textContent =
        "Career not found";

    return;

}

       const career = careerDoc.data();

console.log("Career ID loaded:", careerDoc.id);
console.log("Activities from career:", career.activities);

const allActivities =
    career.activities || [];


    const completed =
    allActivities.filter(function (activity, index) {

        const activityId =
            selectedCareer + "-activity-" + index;

        return completedActivities.includes(activityId);

    }).length;


        const total =
            allActivities.length;


        const percentage =
            Math.round((completed / total) * 100);


        careerGoal.textContent =
            career.title;


        overallProgress.textContent =
            percentage + "%";


        roadmapCompleted.textContent =
            completed + " of " + total + " Activities";


        completedMilestones.innerHTML = "";

allActivities.forEach(function (activity, index) {

    const activityId =
        selectedCareer + "-activity-" + index;

    if (completedActivities.includes(activityId)) {

        completedMilestones.innerHTML += `
            <li>
                <i class="fa-solid fa-check"></i>
                ${activity}
            </li>
        `;

    }

});


        achievementsList.innerHTML = "";


       if (completed >= 3) {
    achievementsList.innerHTML += `
        <li>
            <i class="fa-solid fa-trophy"></i>
            3 Activities Completed
        </li>
    `;
}

if (completed >= 5) {
    achievementsList.innerHTML += `
        <li>
            <i class="fa-solid fa-trophy"></i>
            5 Activities Completed
        </li>
    `;
}

if (completed >= 10) {
    achievementsList.innerHTML += `
        <li>
            <i class="fa-solid fa-trophy"></i>
            10 Activities Completed
        </li>
    `;
}


        roadmapProgress.innerHTML = "";

allActivities.forEach(function (activity, index) {

    const activityId =
        selectedCareer + "-activity-" + index;

    if (completedActivities.includes(activityId)) {

        roadmapProgress.innerHTML += `
            <li>
                <i class="fa-solid fa-check"></i>
                ${activity}
            </li>
        `;

    } else {

        roadmapProgress.innerHTML += `
            <li>
                <i class="fa-regular fa-circle"></i>
                ${activity}
            </li>
        `;

    }

});


       if (completed < total) {

    nextGoal.textContent =
        allActivities[completed];

} else {

    nextGoal.textContent =
        "All activities completed!";

}

    }

});