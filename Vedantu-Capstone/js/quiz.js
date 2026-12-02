const quizName = "HTML & CSS Quiz";
const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        answer: 0
    },
    {
        question: "Which language is used to style web pages?",
        options: ["HTML", "CSS", "Python", "Java"],
        answer: 1
    },
    {
        question: "Which tag represents the largest heading?",
        options: ["<h6>", "<head>", "<h1>", "<heading>"],
        answer: 2
    },
    {
        question: "Which CSS selector targets an element with id=\"menu\"?",
        options: [".menu", "#menu", "*menu", "&menu"],
        answer: 1
    },
    {
        question: "Which CSS property changes the text color?",
        options: ["font-style", "background-color", "color", "text-weight"],
        answer: 2
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

function displayQuestion() {
    const question = questions[currentQuestion];
    const questionNumber = document.getElementById("question-number");
    const questionTitle = document.getElementById("question");
    const optionsContainer = document.getElementById("options");
    const nextButton = document.getElementById("next-button");
    const progressFill = document.getElementById("progress-fill");
    const feedback = document.getElementById("feedback");

    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
    questionTitle.textContent = question.question;
    document.getElementById("score-display").textContent = `Score: ${score}`;
    optionsContainer.replaceChildren();

    question.options.forEach(function (option, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "option";
        button.textContent = option;
        button.addEventListener("click", function () {
            selectAnswer(index, button);
        });
        optionsContainer.appendChild(button);
    });

    const progress = Math.round((currentQuestion / questions.length) * 100);
    progressFill.style.width = `${progress}%`;
    progressFill.setAttribute("aria-valuenow", String(progress));
    feedback.textContent = "";
    nextButton.disabled = true;
    nextButton.textContent = currentQuestion === questions.length - 1
        ? "See Your Result →"
        : "Next Question →";
    answered = false;
}

function selectAnswer(selectedIndex, selectedButton) {
    if (answered) {
        return;
    }

    answered = true;
    const correctAnswer = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option");

    buttons.forEach(function (button, index) {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedIndex === correctAnswer) {
        score++;
        document.getElementById("feedback").textContent = "Correct answer! Great work.";
    } else {
        selectedButton.classList.add("wrong");
        document.getElementById("feedback").textContent =
            `Not quite. The correct answer is ${questions[currentQuestion].options[correctAnswer]}.`;
    }

    document.getElementById("score-display").textContent = `Score: ${score}`;
    document.getElementById("next-button").disabled = false;
}

function nextQuestion() {
    if (!answered) {
        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        displayQuestion();
        document.getElementById("question").focus();
    } else {
        showResult();
    }
}

function showResult() {
    const percentage = Math.round((score / questions.length) * 100);
    const resultCard = document.getElementById("result-card");
    const quizCard = document.getElementById("quiz-card");
    const results = readQuizResults();

    results.push({
        quizName: quizName,
        score: percentage,
        correctAnswers: score,
        totalQuestions: questions.length,
        date: new Date().toLocaleDateString()
    });

    localStorage.setItem("vedantuQuizResults", JSON.stringify(results));

    document.getElementById("final-score").textContent =
        `${score}/${questions.length} (${percentage}%)`;
    document.getElementById("result-message").textContent =
        percentage >= 80
            ? "Excellent work! You have a strong understanding of the basics."
            : percentage >= 60
                ? "Good effort! Review a few topics and try again."
                : "Keep practicing. A little review will help you improve.";

    quizCard.hidden = true;
    resultCard.hidden = false;
    resultCard.focus();
}

function readQuizResults() {
    const storedResults = localStorage.getItem("vedantuQuizResults");

    if (!storedResults) {
        return [];
    }

    try {
        const results = JSON.parse(storedResults);

        if (Array.isArray(results)) {
            return results;
        }

        console.error('Expected an array in local storage key "vedantuQuizResults".');
    } catch (error) {
        console.error('Unable to read local storage key "vedantuQuizResults".', error);
    }

    return [];
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;
    document.getElementById("result-card").hidden = true;
    document.getElementById("quiz-card").hidden = false;
    displayQuestion();
}

displayQuestion();
