import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    doc,
    getDoc,
    updateDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

let careerId = "";

const learningContent = {
    doctor: [
        "Research the main responsibilities of a doctor.",
        "Research the different types of doctors.",
        "Research the qualifications needed to become a doctor."
    ],

    "software-developer": [
        "Research the programming languages used by software developers.",
        "Research the tools developers use to build applications.",
        "Research the skills needed to become a software developer."
    ],

    architect: [
        "Research the responsibilities of an architect.",
        "Research the software used to design buildings.",
        "Research environmentally friendly building designs."
    ],

    accountant: [
        "Research the responsibilities of an accountant.",
        "Research how businesses calculate profit.",
        "Research the qualifications needed to become an accountant."
    ],

    teacher: [
        "Research different teaching methods.",
        "Research how teachers manage classrooms.",
        "Research the qualifications needed to become a teacher."
    ],

    "marketing-manager": [
        "Research different types of marketing.",
        "Research how businesses promote their products.",
        "Research how businesses measure marketing success."
    ]
};

function showLearningActivities(careerId, user, userData) {
    const section = document.getElementById("careerLearningSection");
    const questionsDiv = document.getElementById("careerQuizzes");
    const activityDiv = document.getElementById("careerPracticalActivity");

    const questions = learningContent[careerId];

    if (!questions || !section || !questionsDiv || !activityDiv) {
        return;
    }

    section.hidden = false;
    questionsDiv.innerHTML = "";

    const savedNotes = userData.researchNotes || {};

    questions.forEach(function (question, index) {
        const noteId = careerId + "-" + index;

        questionsDiv.innerHTML += `
            <div class="career-details-card">
                <h3>${question}</h3>

                <textarea
                    id="note-${index}"
                    rows="4"
                    placeholder="Write your research notes here..."
                >${savedNotes[noteId] || ""}</textarea>
            </div>
        `;
    });

    questionsDiv.innerHTML += `
        <button id="saveNotes">Save Notes</button>
        <p id="notesMessage"></p>
    `;

    activityDiv.innerHTML = "";

    document.getElementById("saveNotes").addEventListener("click", async function () {
        const notes = {};

        questions.forEach(function (question, index) {
            notes[careerId + "-" + index] =
                document.getElementById("note-" + index).value;
        });

        try {
            await updateDoc(doc(db, "users", user.uid), {
                researchNotes: {
                    ...savedNotes,
                    ...notes
                }
            });

            document.getElementById("notesMessage").textContent =
                "Notes saved successfully!";
        } catch (error) {
            console.error("Error saving notes:", error);

            document.getElementById("notesMessage").textContent =
                "Could not save notes. Please try again.";
        }
    });
}

async function recordTrophyEvent(user, metric, eventId) {
try {
const token = await user.getIdToken();

    const response = await fetch(
        "https://careerbloom-backend.onrender.com/api/activity-completed",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                metric: metric,
                eventId: eventId
            })
        }
    );

    const result = await response.json();

    console.log("XP event result:", metric, result);

    if (response.ok && result.xpAdded > 0) {
    alert("You earned " + result.xpAdded + " XP!");
}

    if (!response.ok) {
        console.error("XP event failed:", result);
    }

} catch (error) {
    console.error("Unable to send XP event:", error);
}

}

onAuthStateChanged(auth, async function (user) {

    if (!user) {
        window.location.href = "login.html";
        return;
    }
    // Get the user's selected career
const params = new URLSearchParams(window.location.search);
careerId = params.get("id");

const userDoc = await getDoc(
    doc(db, "users", user.uid)
);

const userData = userDoc.data() || {};

if (!careerId) {
    alert("Please select a career first.");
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

showLearningActivities(careerId, user, userData);

await recordTrophyEvent(
    user,
    "career-viewed",
    crypto.randomUUID()
);

    console.log("Career loaded:", career);
    console.log("Career ID:", careerId);

    // --------------------------------
    // CAREER INFORMATION
    // --------------------------------

    const careerTitle =
        document.getElementById("careerTitle");

    const careerDescription =
        document.getElementById("careerDescription");

    const careerSalary =
        document.getElementById("careerSalary");

    const careerEducation =
        document.getElementById("careerEducation");

    const careerEnvironment =
        document.getElementById("careerWorkEnvironment");

    const careerOutlook =
        document.getElementById("careerJobOutlook");

    if (careerTitle) {
        careerTitle.textContent =
            career.title || "";
    }

    if (careerDescription) {
        careerDescription.textContent =
            career.description || "";
    }

    if (careerSalary) {
        careerSalary.textContent =
            career.salary || "";
    }

    if (careerEducation) {
        careerEducation.textContent =
            career.education || "";
    }

    if (careerEnvironment) {
        careerEnvironment.textContent =
            career.workEnvironment || "";
    }

    if (careerOutlook) {
        careerOutlook.textContent =
            career.jobOutlook || "";
    }

    // --------------------------------
    // SKILLS
    // --------------------------------

    const skillsList =
        document.getElementById("careerSkills");

    if (skillsList) {

        skillsList.innerHTML = "";

        const skills =
            career.skills || [];

        skills.forEach(function (skill) {

            skillsList.innerHTML += `
                <li>${skill}</li>
            `;

        });
    }

    // --------------------------------
    // ACTIVITIES
    // --------------------------------

    const activitiesList =
        document.getElementById("careerActivities");

    let completedActivities =
        userData.completedActivities || [];

    const activities =
        career.activities || [];

    console.log("Career activities:", activities);

    if (activitiesList) {

        activitiesList.innerHTML = "";

        activities.forEach(function (activity, index) {

            const activityId =
                careerId + "-activity-" + index;

            const isCompleted =
                completedActivities.includes(activityId);

            activitiesList.innerHTML += `
                <li>
                    <span>${activity}</span>

                    <button
                        class="career-btn"
                        data-activity="${index}">
                        ${isCompleted ? "Completed ✓" : "Mark Complete"}
                    </button>
                </li>
            `;

        });

        // --------------------------------
        // ACTIVITY BUTTONS
        // --------------------------------

        const activityButtons =
            document.querySelectorAll("[data-activity]");

        activityButtons.forEach(function (button) {

            button.addEventListener("click", async function () {

                const activityIndex =
                    button.getAttribute("data-activity");

                const activityId =
                    careerId + "-activity-" + activityIndex;

                if (
                    !completedActivities.includes(activityId)
                ) {

                    completedActivities.push(activityId);

                    await updateDoc(
                        doc(db, "users", user.uid),
                        {
                            completedActivities:
                                completedActivities
                        }
                    );

                    button.textContent =
                        "Completed ✓";

                        await recordTrophyEvent(
    user,
    "roadmap-milestone-completed",
    crypto.randomUUID()
);
                }

            });

        });
    }

    // --------------------------------
    // DAILY TASKS
    // --------------------------------

    const careerTasksList =
    document.getElementById("careerTasks");

if (careerTasksList) {

    careerTasksList.innerHTML = "";

    const dailyTasks =
        career.dailyTasks || [];

    dailyTasks.forEach(function (task) {

        careerTasksList.innerHTML += `
            <li>${task}</li>
        `;

    });
}

    // --------------------------------
    // ROADMAP
    // --------------------------------

    const roadmapList =
        document.getElementById("careerRoadmap");

    if (roadmapList) {

        roadmapList.innerHTML = "";

        const roadmap =
            career.roadmap || [];

        roadmap.forEach(function (step) {

roadmapList.innerHTML += `
    <p>${step}</p>
`;

});
    }

    // --------------------------------
    // SELECT CAREER
    // --------------------------------

    const selectCareerButton =
    document.getElementById("selectCareer");

if (selectCareerButton) {

    if (userData.selectedCareer === careerId) {
        selectCareerButton.textContent = "Currently Selected ✓";
    }

    selectCareerButton.addEventListener(
        "click",
        async function () {

            try {

                await updateDoc(
                    doc(db, "users", user.uid),
                    {
                        selectedCareer: careerId
                    }
                );

                await recordTrophyEvent(
    user,
    "career-selected",
    crypto.randomUUID()
);

                selectCareerButton.textContent =
    "Currently Selected ✓";

selectCareerButton.disabled = true;

console.log("Selected career:", careerId);

            } catch (error) {

                console.error("Error selecting career:", error);
                alert("Unable to select this career. Please try again.");

            }
        }
    );
}

});