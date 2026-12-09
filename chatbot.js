const input = document.querySelector(".chatbot-card input");

const sendButton =
    document.querySelector(".chatbot-button");

const questions =
    document.querySelectorAll(".chatbot-page-questions button");


function answerQuestion(question) {

    const questionText =
        question.toLowerCase();

    if (questionText.includes("career matches")) {

        return "Your career matches are based on your interests, skills and goals.";

    }

    if (questionText.includes("improve my skills")) {

        return "Review the skills required for your selected career and complete the activities in your career roadmap.";

    }

    if (questionText.includes("learn next")) {

        return "Check your Career Roadmap and Progress Tracker to see your next recommended activity.";

    }

    if (questionText.includes("career roadmap")) {

        return "Your Career Roadmap shows the activities you should complete to work towards your selected career.";

    }

    return "I can help you with careers, skills, salaries, education and career pathways.";
}


function sendMessage() {

    const question =
        input.value.trim();

    if (question === "") {

        alert("Please enter a question.");

        return;

    }

    alert(answerQuestion(question));

    input.value = "";

}


sendButton.addEventListener(
    "click",
    sendMessage
);


questions.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            input.value =
                button.textContent.trim();

            sendMessage();

        }
    );

});