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
