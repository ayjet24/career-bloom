const skillCareer = document.getElementById("skillCareer");
const currentSkills = document.getElementById("currentSkills");
const analyzeSkillsButton = document.getElementById("analyzeSkillsButton");
const skillResponseCard = document.getElementById("skillResponseCard");
const skillResponse = document.getElementById("skillResponse");
const skillError = document.getElementById("skillError");

analyzeSkillsButton.addEventListener("click", async function () {

    const career = skillCareer.value.trim();
    const skills = currentSkills.value.trim();

    if (!career || !skills) {
        skillError.textContent =
            "Please enter your target career and current skills.";
        return;
    }

    skillError.textContent = "";
    skillResponseCard.style.display = "block";
    skillResponse.textContent = "Analysing your skills...";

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
                        "Analyse the skill gap between the user's current skills and the skills normally needed for the target career. Identify skills the user already has, skills they should develop, which skills they should prioritise, and practical next steps. Give clear and concise career guidance.\n\nTarget Career:\n" +
                        career +
                        "\n\nCurrent Skills:\n" +
                        skills
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || "The AI service could not process your request."
            );
        }

        skillResponse.innerHTML = data.answer
            .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
            .replace(/\n/g, "<br>");

    } catch (error) {

        console.error(error);

        skillResponse.textContent =
            "Something went wrong while analysing your skills.";

    }

});
