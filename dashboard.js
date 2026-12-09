import { auth, db } from "./firebase.js";

import {
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    collection,
    getDocs,
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


const welcomeMessage =
    document.getElementById("welcomeMessage");

const questionnaireStatus =
    document.getElementById("questionnaireStatus");

const recommendationCount =
    document.getElementById("recommendationCount");

const careerMatch =
    document.getElementById("careerMatch");

const careerDetailsLink =
    document.getElementById("careerDetailsLink");
    
const roadmapProgress =
    document.getElementById("roadmapProgress");

const overallProgress =
    document.getElementById("overallProgress");

const careerContainer =
    document.getElementById("careerContainer");

const xpPoints =
    document.getElementById("xpPoints");


onAuthStateChanged(auth, async function (user) {

    if (user) {

        const userDoc =
            await getDoc(doc(db, "users", user.uid));

       const userData =
            userDoc.data();

            const xpPoints =
    document.getElementById("xpPoints");

xpPoints.textContent =
    (userData.xp || 0) + " XP";
        
            xpPoints.textContent =
    (userData.xp || 0) + " XP";


        // Welcome message

        welcomeMessage.textContent =
            "Welcome to CareerBloom, " + userData.fullName + " 👋";


        // Questionnaire

        if (userData.questionnaireCompleted) {

            questionnaireStatus.textContent = "Completed";

        } else {

            questionnaireStatus.textContent = "Not Completed";

        }


        // Number of careers

        const careersSnapshot =
            await getDocs(collection(db, "careers"));

        recommendationCount.textContent =
            careersSnapshot.size + " Careers";

/* ==============================
   Career Match
   ============================== */

let highestMatch = 0;
let topCareerId = "";

const careerMatchScores = {};

const userInterests = userData.interests || [];
const userSkills = userData.skills || [];
const userGoals = userData.goals || [];

// Calculate the match score for each career
careersSnapshot.forEach(function (careerDoc) {
    const career = careerDoc.data();

    const careerInterests = career.interests || [];
    const careerSkills = career.skills || [];
    const careerGoals = career.goals || [];

    let matches = 0;
    let total = 0;

    // Compare interests
    userInterests.forEach(function (item) {
        total++;

        if (careerInterests.includes(item)) {
            matches++;
        }
    });

    // Compare skills
    userSkills.forEach(function (item) {
        total++;

        if (careerSkills.includes(item)) {
            matches++;
        }
    });

    // Compare career goals
    userGoals.forEach(function (item) {
        total++;

        if (careerGoals.includes(item)) {
            matches++;
        }
    });

    // Calculate the percentage
    if (total > 0) {
        const match = Math.round((matches / total) * 100);

        careerMatchScores[careerDoc.id] = match;

        // Find the highest-scoring career
        if (match > highestMatch) {
            highestMatch = match;
            topCareerId = careerDoc.id;
        }
    }
});

// Save the highest-scoring career if none is selected
if (topCareerId && !userData.selectedCareer) {
    await setDoc(
        doc(db, "users", user.uid),
        { selectedCareer: topCareerId },
        { merge: true }
    );

    userData.selectedCareer = topCareerId;
}

// Use the selected career, or the highest-scoring career
const displayedCareerId =
    userData.selectedCareer || topCareerId;

// Get the score for the displayed career
const displayedMatch =
    careerMatchScores[displayedCareerId] ?? 0;

// Display the match score
careerMatch.textContent = displayedMatch + "%";

// Clear the previous recommendation
careerContainer.innerHTML = "";

// Display the career details
if (displayedCareerId) {
    const topCareerDoc = await getDoc(
        doc(db, "careers", displayedCareerId)
    );

    if (topCareerDoc.exists()) {
        const topCareer = topCareerDoc.data();

        careerDetailsLink.href =
            "career-details.html?id=" + displayedCareerId;

        careerContainer.innerHTML = `
            <div class="recommendation-card">
                <i class="fa-solid fa-briefcase"></i>
                <h3>${topCareer.title}</h3>
                <p>${displayedMatch}% Match</p>
                <button
                    onclick="window.location.href='career-details.html?id=${displayedCareerId}'">
                    View Career
                </button>
            </div>
        `;
    }
}
        // Career Roadmap

        if (userData.selectedCareer) {

            const careerDoc = await getDoc(
                doc(db, "careers", userData.selectedCareer)
            );

            if (careerDoc.exists()) {

                const careerData = careerDoc.data();
                const activities = careerData.activities || [];
                const completedActivities =
                    userData.completedActivities || [];

                let completed = 0;

                activities.forEach(function (activity, index) {

                    const activityId =
                        userData.selectedCareer + "-activity-" + index;

                    if (completedActivities.includes(activityId)) {
                        completed++;
                    }

                });

                const total = activities.length;

                const percentage = total > 0
                    ? Math.round((completed / total) * 100)
                    : 0;

                roadmapProgress.textContent =
                    completed + " / " + total + " Activities";

                overallProgress.textContent =
                    percentage + "%";

            } else {

                roadmapProgress.textContent = "0 / 0 Activities";
                overallProgress.textContent = "0%";

            }

        } else {

            roadmapProgress.textContent = "0 / 0 Activities";
            overallProgress.textContent = "0%";

        }

    }

});

// ==============================
// Motivation Quote
// ==============================

const quotes = [
    "Your potential grows when curiosity becomes a habit, not just a moment of inspiration.",
    "A meaningful career begins with understanding what you can become, not just where you are today.",
    "Every skill you develop expands the range of opportunities available to you.",
    "Confidence grows when preparation turns uncertainty into something you can navigate.",
    "Your career is not a fixed path; it is a journey shaped by learning and choice.",
    "The right opportunity often begins with the courage to explore something unfamiliar.",
    "Progress becomes powerful when every experience teaches you something useful about yourself.",
    "Your future career is built through the skills, decisions, and connections you develop today.",
    "Learning does more than improve your knowledge; it expands the possibilities you can pursue.",
    "Great careers grow from small decisions made consistently with purpose and curiosity.",
    "Your strengths become valuable when you discover where they can create meaningful impact.",
    "Do not measure your potential by where you started; measure it by how far you are willing to grow.",
    "A career decision becomes clearer when you understand both your ambitions and your abilities.",
    "The future belongs to people willing to keep learning as the world around them evolves.",
    "Every challenge can reveal a capability you had not yet recognised in yourself.",
    "Your next opportunity may be closer than you think, waiting behind one courageous decision.",
    "Career growth begins when you stop waiting for certainty and start exploring possibility.",
    "The skills you build today can become the opportunities you rely on tomorrow.",
    "Your unique combination of interests, strengths, and experiences can create a career uniquely yours.",
    "Success becomes more achievable when ambition is matched with intentional action.",
    "The strongest career plans leave room for discovery, change, and unexpected opportunities.",
    "Your first job is a starting point, not a definition of your entire career.",
    "Growth happens when you turn setbacks into lessons instead of letting them become limitations.",
    "A changing workplace rewards people who remain adaptable, curious, and willing to learn.",
    "Your career can evolve as you discover new interests, strengths, and possibilities.",
    "Opportunity favours those who prepare before they know exactly when opportunity will arrive.",
    "You do not need every answer today; you need the confidence to find the next one.",
    "The future of work belongs to people who combine human strengths with continuous learning.",
    "A career aligned with your strengths can turn effort into meaningful progress.",
    "Every new skill is another door you give your future the ability to open.",
    "Your ambitions deserve a plan that turns possibilities into practical next steps.",
    "Career confidence comes from knowing yourself, developing your abilities, and acting with purpose.",
    "The best career investment is building capabilities that remain valuable as industries change.",
    "Your experiences are not wasted when they help you understand where you want to go next.",
    "Progress is rarely a straight line, but every thoughtful step can move you forward.",
    "Discovering the right career starts with asking better questions about yourself and your future.",
    "Your potential is not limited by your current experience; it can expand with every opportunity to learn.",
    "A career worth building should challenge your abilities while reflecting what matters to you.",
    "The workplace will keep changing, but the ability to learn will always move with you.",
    "Your next chapter can begin with one decision to take your ambitions seriously.",
    "Resilience turns career uncertainty into an opportunity to learn, adapt, and redirect.",
    "The right career path connects what you can do with what you genuinely want to achieve.",
    "Do not wait to feel completely ready; meaningful growth often begins before confidence arrives.",
    "Your career story is shaped by the choices you make when possibilities are still uncertain.",
    "Knowledge creates options, experience creates perspective, and action creates progress.",
    "Finding your direction becomes easier when you understand the strengths you bring with you.",
    "Ambition gives you a destination; learning gives you more ways to reach it.",
    "The future is not something you simply enter; it is something you prepare yourself to shape.",
    "Your career potential becomes clearer when you combine self-awareness with informed decisions.",
    "Build a career that grows with you, challenges you, and reflects the person you are becoming.",
];

document.getElementById("generateQuote").addEventListener("click", function () {

    const randomQuote =
        quotes[Math.floor(Math.random() * quotes.length)];

    document.getElementById("dailyQuote").textContent =
        `"${randomQuote}"`;

});