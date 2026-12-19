const jobDescription = document.getElementById("jobDescription");
const analyzeJobButton = document.getElementById("analyzeJobButton");
const jobResponseCard = document.getElementById("jobResponseCard");
const jobResponse = document.getElementById("jobResponse");
const jobError = document.getElementById("jobError");

analyzeJobButton.addEventListener("click", async function () {

    const jobText = jobDescription.value.trim();

    if (!jobText) {
        jobError.textContent = "Please paste a job description.";
        return;
    }

    jobError.textContent = "";
    jobResponseCard.style.display = "block";
    jobResponse.textContent = "Analysing the job description...";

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
                        "Analyse the following job description for a career guidance platform. Identify the key skills, main responsibilities, qualifications or requirements, important keywords, and what a candidate should focus on when applying. Give clear and practical advice. Keep the response concise.\n\nJob Description:\n" +
                        jobText
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "The AI service could not process your request."
            );
        }

        jobResponse.innerHTML = data.answer
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br>");

    } catch (error) {

        console.error(error);

        jobResponse.textContent =
            "Something went wrong while analysing the job description.";

    }

});
