const questions = [
    {
        question: "Which CSS property controls text size?",
        options: ["font-style", "text-size", "font-size", "text-style"],
        answer: 2
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["var", "int", "string", "num"],
        answer: 0
    }
];

let index = 0;
let score = 0;

const questionEl = document.getElementById("question");
const optionsList = document.getElementById("options-list");
const nextBtn = document.getElementById("next-btn");

const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");

const scoreEl = document.getElementById("score");
const highScoreEl = document.getElementById("high-score");

const restartBtn = document.getElementById("restart-btn");

function loadQuestion() {
    const q = questions[index];
    questionEl.textContent = q.question;

    optionsList.innerHTML = "";

    q.options.forEach((opt, i) => {
        const li = document.createElement("li");

        li.innerHTML = `
            <label>
                <input type="radio" name="option" value="${i}">
                ${opt}
            </label>
        `;

        optionsList.appendChild(li);
    });
}

nextBtn.addEventListener("click", () => {
    const selected = document.querySelector('input[name="option"]:checked');

    if (!selected) {
        alert("Please select an answer!");
        return;
    }

    if (parseInt(selected.value) === questions[index].answer) {
        score++;
    }

    index++;

    if (index < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizBox.classList.add("hidden");
    resultBox.classList.remove("hidden");

    scoreEl.textContent = score;

    let highScore = localStorage.getItem("highScore") || 0;

    if (score > highScore) {
        localStorage.setItem("highScore", score);
        highScore = score;
    }

    highScoreEl.textContent = highScore;
}

restartBtn.addEventListener("click", () => {
    index = 0;
    score = 0;

    resultBox.classList.add("hidden");
    quizBox.classList.remove("hidden");

    loadQuestion();
});

loadQuestion();
