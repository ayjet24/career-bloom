const targetCareer = document.getElementById("targetCareer");
const cvText = document.getElementById("cvText");
const reviewCvButton = document.getElementById("reviewCvButton");
const cvResponseCard = document.getElementById("cvResponseCard");
const cvResponse = document.getElementById("cvResponse");
const cvError = document.getElementById("cvError");

reviewCvButton.addEventListener("click", async function () {

    const career = targetCareer.value.trim();
    const cv = cvText.value.trim();

    if (!career || !cv) {
        cvError.textContent = "Please enter your target career and paste your CV.";
        return;
    }

    cvError.textContent = "";
    cvResponseCard.style.display = "block";
    cvResponse.textContent = "Reviewing your CV...";

    try {

        const response = await fetch(
            "https://careerbloom-backend.onrender.com/api/career-advice",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message:
                        "Review the following CV for a person applying for the career of " +
                        career +
                        ". Give clear and practical feedback. Cover strengths, areas to improve, relevant skills, missing skills and specific suggestions. Keep the advice concise and useful.\n\nCV:\n" +
                        cv
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "The AI service could not process your request.");
        }

        cvResponse.innerHTML = data.answer
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br>");

    } catch (error) {

        console.error(error);

        cvResponse.textContent =
            "Something went wrong while reviewing your CV.";

    }

});