const button = document.getElementById("getAdviceButton");
const question = document.getElementById("careerQuestion");
const responseCard = document.getElementById("aiResponseCard");
const responseText = document.getElementById("aiResponse");
const errorMessage = document.getElementById("errorMessage");

button.addEventListener("click", async function () {

    const userQuestion = question.value.trim();

    if (userQuestion === "") {
        errorMessage.textContent = "Please enter a question.";
        responseCard.style.display = "none";
        return;
    }

    errorMessage.textContent = "";
    button.textContent = "Getting AI Advice...";
    button.disabled = true;

    try {

        const response = await fetch(
            "https://careerbloom-backend.onrender.com/api/career-advice",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify({
                    message: userQuestion
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Something went wrong.");
        }

        responseText.textContent = data.answer;
        responseCard.style.display = "block";

    } catch (error) {

        console.error(error);

        errorMessage.textContent =
            "Unable to get AI advice. Please try again.";

        responseCard.style.display = "none";

    }

    button.textContent = "Get AI Advice";
    button.disabled = false;

});