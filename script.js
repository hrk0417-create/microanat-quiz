let mode = "random";

let currentWord;
let currentDirection;

let correctCount = 0;
let wrongCount = 0;

function setMode(newMode) {

    mode = newMode;

    if (mode === "jp-en") {
        document.getElementById("modeDisplay").textContent =
            "日→英モード";
    }

    if (mode === "en-jp") {
        document.getElementById("modeDisplay").textContent =
            "英→日モード";
    }

    if (mode === "random") {
        document.getElementById("modeDisplay").textContent =
            "ランダムモード";
    }

    nextQuestion();
}

function nextQuestion() {

    const randomIndex =
        Math.floor(Math.random() * words.length);

    currentWord = words[randomIndex];

    if (mode === "jp-en") {

        currentDirection = "jp-en";

    } else if (mode === "en-jp") {

        currentDirection = "en-jp";

    } else {

        currentDirection =
            Math.random() < 0.5 ?
            "jp-en" :
            "en-jp";
    }

    if (currentDirection === "jp-en") {

        document.getElementById("question")
            .textContent = currentWord.jp;

    } else {

        document.getElementById("question")
            .textContent = currentWord.en;
    }

    document.getElementById("answer").value = "";

    document.getElementById("result").textContent = "";

    document.getElementById("answer").focus();
}

function checkAnswer() {

    const userAnswer =
        document.getElementById("answer")
            .value
            .trim()
            .toLowerCase();

    let correctAnswer;

    if (currentDirection === "jp-en") {

        correctAnswer =
            currentWord.en.toLowerCase();

    } else {

        correctAnswer =
            currentWord.jp.toLowerCase();
    }

    if (userAnswer === correctAnswer) {

        correctCount++;

        document.getElementById("result")
            .textContent = "✅ 正解！";

        updateStats();

        setTimeout(nextQuestion, 800);

    } else {

        wrongCount++;

        document.getElementById("result")
            .textContent =
            "❌ 正答: " +
            (currentDirection === "jp-en"
                ? currentWord.en
                : currentWord.jp);

        updateStats();
    }

}

function updateStats() {

    document.getElementById("correctCount")
        .textContent = correctCount;

    document.getElementById("wrongCount")
        .textContent = wrongCount;

    const total =
        correctCount + wrongCount;

    const accuracy =
        total === 0
            ? 0
            : Math.round(correctCount / total * 100);

    document.getElementById("accuracy")
        .textContent = accuracy;
}

document
    .getElementById("answer")
    .addEventListener("keydown", function (event) {

        if (event.key === "Enter") {
            checkAnswer();
        }

    });

nextQuestion();