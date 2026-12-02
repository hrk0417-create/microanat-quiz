let mode = "random";
let partyMode = false;

let reviewMode = false;
let reviewQueue = [];

let waitingNext = false;
let questionCount = 0;

let currentWord;
let currentDirection;

let correctCount = 0;
let wrongCount = 0;

function setMode(newMode){

    mode = newMode;

    if(mode==="jp-en"){
        document.getElementById("modeDisplay")
        .textContent="日→英モード";
    }

    if(mode==="en-jp"){
        document.getElementById("modeDisplay")
        .textContent="英→日モード";
    }

    if(mode==="random"){
        document.getElementById("modeDisplay")
        .textContent="ランダムモード";
    }

    nextQuestion();
}

function nextQuestion(){

    questionCount++;

    if(
        reviewMode &&
        reviewQueue.length > 0 &&
        reviewQueue[0].showAt <= questionCount
    ){

        currentWord =
            reviewQueue.shift().word;

    }else{

        const randomIndex =
            Math.floor(
                Math.random() * words.length
            );

        currentWord =
            words[randomIndex];
    }

    if(mode==="jp-en"){

        currentDirection="jp-en";

    }else if(mode==="en-jp"){

        currentDirection="en-jp";

    }else{

        currentDirection =
            Math.random() < 0.5
            ? "jp-en"
            : "en-jp";
    }

    if(currentDirection==="jp-en"){

        document.getElementById("question")
        .textContent=currentWord.jp;

    }else{

        document.getElementById("question")
        .textContent=currentWord.en;
    }

    document.getElementById("answer").value="";
    document.getElementById("result").textContent="";

    document.getElementById("answer").focus();
}

function checkAnswer(){

    if(waitingNext){

        waitingNext = false;

        nextQuestion();

        return;
    }

    const userAnswer =
        document.getElementById("answer")
        .value
        .trim()
        .toLowerCase();

    let correctAnswer;

    if(currentDirection==="jp-en"){

        correctAnswer =
            currentWord.en.toLowerCase();

    }else{

        correctAnswer =
            currentWord.jp.toLowerCase();
    }

    if(userAnswer===correctAnswer){

        correctCount++;

        if(partyMode){

            document.getElementById("result")
            .textContent =
            "🎰 FEVER!! 🎰 Enterで次へ";

            jackpotEffect();

        }else{

            document.getElementById("result")
            .textContent =
            "✅ 正解！ Enterで次へ";
        }

    }else{

        wrongCount++;

        if(reviewMode){

            reviewQueue.push({
                word: currentWord,
                showAt: questionCount + 5
            });

        }

        document.getElementById("result")
        .textContent =
        "❌ 正答: "
        +
        (
            currentDirection==="jp-en"
            ? currentWord.en
            : currentWord.jp
        )
        +
        (
            reviewMode
            ? " （5問後に再出題）"
            : ""
        )
        +
        " Enterで次へ";
    }

    updateStats();

    waitingNext = true;
}

function updateStats(){

    document.getElementById("correctCount")
    .textContent=correctCount;

    document.getElementById("wrongCount")
    .textContent=wrongCount;

    const total =
        correctCount + wrongCount;

    const accuracy =
        total===0
        ? 0
        : Math.round(
            correctCount /
            total *
            100
        );

    document.getElementById("accuracy")
    .textContent=accuracy;
}

function togglePartyMode(){

    partyMode = !partyMode;

    if(partyMode){

        alert("🎰 FEVER MODE ON!");

    }else{

        alert("通常モード");
    }
}

function toggleReviewMode(){

    reviewMode = !reviewMode;

    if(reviewMode){

        alert("🧠 5問後復習 ON");

    }else{

        alert("🧠 5問後復習 OFF");

        reviewQueue = [];
    }
}

function jackpotEffect(){

    document.body.classList.add("rainbow");

    setTimeout(() => {

        document.body.classList.remove(
            "rainbow"
        );

    },1500);
}

document
.getElementById("answer")
.addEventListener("keydown",function(event){

    if(event.key==="Enter"){

        checkAnswer();
    }
});

nextQuestion();
