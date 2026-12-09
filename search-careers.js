import { db } from "./firebase.js";

import {
    collection,
    getDocs
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");

const salaryFilter =
    document.getElementById("salaryFilter");

const educationFilter =
    document.getElementById("educationFilter");

const careerContainer =
    document.getElementById("careerContainer");


// Load careers from Firestore

const snapshot =
    await getDocs(collection(db, "careers"));

const careers = [];


snapshot.forEach(function (careerDoc) {

    careers.push({

        id: careerDoc.id,

        ...careerDoc.data()

    });

});

// Load career categories
const categories = [];

careers.forEach(function (career) {
    if (career.category && !categories.includes(career.category)) {
        categories.push(career.category);
    }
});

categories.sort();

categories.forEach(function (category) {
    categoryFilter.innerHTML += `
        <option value="${category}">
            ${category}
        </option>
    `;
});

// Career Statistics

document.getElementById("technologyCount").textContent =
    careers.length;


// Display careers

function displayCareers(careersToShow) {

    if (careersToShow.length === 0) {

        careerContainer.innerHTML =
            "<p>No careers found matching your search.</p>";

        return;

    }


    careerContainer.innerHTML = "";


    careersToShow.forEach(function (career) {

        careerContainer.innerHTML += `

            <div class="small-career-card">

                <h3>${career.title}</h3>

                <p>${career.salary}</p>

                <button
                    class="career-btn"
                    data-career="${career.id}">

                    View Details

                </button>

            </div>

        `;

    });


    // Add buttons

    const buttons =
        document.querySelectorAll("[data-career]");


    buttons.forEach(function (button) {

        button.addEventListener("click", function () {

            const careerId =
                button.getAttribute("data-career");

            window.location.href =
                "career-details.html?id=" + careerId;

        });

    });

}


// Filter careers

function filterCareers() {

    const searchText =
        searchInput.value.toLowerCase().trim();

    const selectedCategory =
        categoryFilter.value;

    const selectedSalary =
        salaryFilter.value;

    const selectedEducation =
        educationFilter.value;


    const filteredCareers =
        careers.filter(function (career) {

            // Salary filter
            let salaryMatches = true;

            const salaryText =
                career.salary || "";

            if (!salaryText) {
                salaryMatches = selectedSalary === "Any";
            }

            const salaryNumbers = salaryText.match(/\d[\d,]*/g);

            let minimumSalary = 0;
            let maximumSalary = 0;

            if (
                salaryNumbers &&
                salaryNumbers.length >= 2
            ) {
                minimumSalary =
                    Number(
                        salaryNumbers[0].replace(/,/g, "")
                    );

                maximumSalary =
                    Number(
                        salaryNumbers[1].replace(/,/g, "")
                    );
            }

            if (
                selectedSalary === "Under £30,000"
            ) {
                salaryMatches =
                    maximumSalary < 30000;
            }
            else if (
                selectedSalary === "£30,000 - £50,000"
            ) {
                salaryMatches =
                    maximumSalary >= 30000 &&
                    minimumSalary <= 50000;
            }
            else if (
                selectedSalary === "£50,000 - £75,000"
            ) {
                salaryMatches =
                    maximumSalary > 50000 &&
                    minimumSalary <= 75000;
            }
            else if (
                selectedSalary === "Over £75,000"
            ) {
                salaryMatches =
                    maximumSalary > 75000;
            }


            // Education filter
            let educationMatches = true;

            const education =
                (career.education || "").toLowerCase();

            if (selectedEducation === "GCSEs") {
                educationMatches =
                    education.includes("gcse");
            }
            else if (selectedEducation === "A Levels") {
                educationMatches =
                    education.includes("a level");
            }
            else if (
                selectedEducation === "College / Diploma"
            ) {
                educationMatches =
                    education.includes("college") ||
                    education.includes("diploma");
            }
            else if (
                selectedEducation === "Degree"
            ) {
                educationMatches =
                    education.includes("degree") ||
                    education.includes("bachelor") ||
                    education.includes("master");
            }
            else if (
                selectedEducation === "Apprenticeship"
            ) {
                educationMatches =
                    education.includes("apprenticeship");
            }
            else if (
                selectedEducation === "Professional Qualification"
            ) {
                educationMatches =
                    education.includes("qualification") ||
                    education.includes("professional");
            }


            // Final filters
            return (
                career.title
                    .toLowerCase()
                    .includes(searchText)
                &&
                (
                    selectedCategory === "Any" ||
                    career.category === selectedCategory
                )
                &&
                educationMatches
                &&
                salaryMatches
            );
        });


    displayCareers(filteredCareers);


    if (searchText !== "") {

        careerContainer.scrollIntoView({
            behavior: "smooth"
        });

    }
}


// Display all careers initially

displayCareers(careers);


// Search

searchInput.addEventListener(
    "input",
    filterCareers
);


// Category filter

categoryFilter.addEventListener(
    "change",
    filterCareers
);


// Salary filter

salaryFilter.addEventListener(
    "change",
    filterCareers
);


// Education filter

educationFilter.addEventListener(
    "change",
    filterCareers
);
