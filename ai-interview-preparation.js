const generateButton = document.getElementById("generateQuestionsButton");
const careerInput = document.getElementById("careerInput");
const responseCard = document.getElementById("interviewResponseCard");
const responseText = document.getElementById("interviewResponse");
const errorMessage = document.getElementById("interviewError");


generateButton.addEventListener("click", async function () {

    const career = careerInput.value.trim();

    // Check that a career has been entered
    if (career === "") {

        errorMessage.textContent =
            "Please enter a career before generating interview questions.";

        responseCard.style.display = "none";

        return;
    }


    // Clear previous error
    errorMessage.textContent = "";


    // Show loading state
    generateButton.textContent = "AI is generating questions...";
    generateButton.disabled = true;


    // Hide previous response
    responseCard.style.display = "none";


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
                        `Generate 5 realistic interview questions for a ${career} position.

Include a mixture of:

1. General interview questions
2. Behavioural questions
3. Career-specific questions
4. Practical or technical questions where appropriate

Do not provide the answers yet.

Present the questions clearly and number them from 1 to 5.`

                })
            }
        );


        const data = await response.json();


        if (!response.ok) {

            throw new Error(
                data.error || "Something went wrong."
            );

        }


        // Display AI response
        responseText.innerHTML = data.answer
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br>");


        responseCard.style.display = "block";


        // Scroll to the generated questions
        responseCard.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });


    } catch (error) {

        console.error(error);

        errorMessage.textContent =
            "Unable to generate interview questions. Please try again.";

        responseCard.style.display = "none";

    }


    // Restore button
    generateButton.textContent =
        "Generate Interview Questions";

    generateButton.disabled = false;

});