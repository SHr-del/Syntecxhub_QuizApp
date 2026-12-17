const questions = [
    {
        question: "Which language is responsible for the content of web pages?",
        answers: [
            {text: "HTML", correct: true},
            {text: "CSS", correct: false},
            {text: "JS", correct: false},
            {text: "Python", correct: false}
            
        ]
    },
    {
        question: "From below, which technology is responsible for styling in web pages?",
        answers: [
            {text: "HTML", correct: false},
            {text: "CSS", correct: true},
            {text: "JS", correct: false},
            {text: "Python", correct: false}
            
        ]

    },
    {
        question: "Which language makes the web pages interacyive?",
        answers: [
            {text: "HTML", correct: false},
            {text: "CSS", correct: false},
            {text: "JS", correct: true},
            {text: "WordPress", correct: false}
            
        ]
    },
    {
        question: "In order to learn coding, what is the most important thing to do?",
        answers: [
            {text: "Watch videos", correct: false},
            {text: "read books", correct: false},
            {text: "practice line by line", correct: false},
            {text: "build projects", correct: true}
            
        ]
    },
    {
        question: "For learning web development, in what order should we leaarn languages?",
        answers: [
            {text: "HTML,Js,CSS", correct: true},
            {text: "CSS,JS,HTML", correct: false},
            {text: "HTML,CSS,JS", correct: true},
            {text: "JS,CSS,HTML", correct: false}
            
        ]
    },
    {
        question: "HTML stands for?",
        answers: [
            {text: "Hot text model language", correct: false},
            {text: "Hyper text markup languge", correct: true},
            {text: "Both A and B", correct: false},
            {text: "None", correct: false}
            
        ]
    },
    {
        question: "which IDEL is used to code when learning web development? ",
        answers: [
            {text: "VScode", correct: true},
            {text: "Pycharm", correct: false},
            {text: "NetBeans", correct: false},
            {text: "Numpy", correct: false}
            
        ]
    }
]

let currentQuestionIndex = 0;
let score = 0;
document.getElementById("question").textContent = questions[currentQuestionIndex].question;
const answerButton = document.querySelectorAll(".btn");
for (let i = 0; i < 4; i++){
    answerButton[i].textContent = questions[currentQuestionIndex].answers[i].text

}
const progressFill = document.querySelector(".progress-fill");
function updateProgress() {
    let progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    
}
const result = document.getElementById("result");
const finalScore = document.getElementById("final-score");
const restartButton = document.getElementById("restart-btn");
const prevButton = document.querySelector(".prev-btn");
prevButton.style.display = "none";
const nextButton = document.querySelector(".next-btn");
const navigationButtons = document.querySelector(".np-btn");
const answerContainer = document.querySelector(".answer-button");
const questionElement = document.getElementById("question")
const progressBar = document.querySelector(".progress-bar");
const timer = document.querySelector(".timer");
const questionNumber = document.querySelector(".no");


function updateQuestionNumber() {
    questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    
}

const startButton = document.querySelector(".start");
startButton.addEventListener("click", function(){
    startButton.style.display = "none";
    questionNumber.style.display = "block";
    timer.style.display = "block";
    progressBar.style.display = "block";
    questionElement.style.display = "block";
    questionNumber.style.display = "block";
    answerContainer.style.display = "grid";
    updateProgress();
    updateQuestionNumber();
    startTimer();
    navigationButtons.style.display = "flex";
    progressFill.style.display = "Block";
    


});
nextButton.addEventListener("click", function(){
    if (currentQuestionIndex < questions.length - 1){
    currentQuestionIndex++;
    prevButton.style.display = "block";
    question.textContent = questions[currentQuestionIndex].question;

    for (let i = 0; i < answerButton.length; i++){
        answerButton[i].classList.remove("correct", "incorrect");
        answerButton[i].disabled = false;
    }
    for (let i = 0; i < answerButton.length; i++){
        answerButton[i].textContent = questions[currentQuestionIndex].answers[i].text;
    }
    updateProgress();
    updateQuestionNumber();
    startTimer();
    if (currentQuestionIndex === questions.length - 1){
        nextButton.style.display = "none";
    }
    }
});

prevButton.addEventListener("click", function() {
    if (currentQuestionIndex > 0){
        currentQuestionIndex--;
        question.textContent = questions[currentQuestionIndex].question;

        for (let i = 0; i < answerButton.length; i++){
        answerButton[i].classList.remove("correct", "incorrect");
        answerButton[i].disabled = false;
        }

        for (let i = 0; i < answerButton.length; i++){
            answerButton[i].textContent = questions[currentQuestionIndex].answers[i].text;
        }
        updateProgress();
        updateQuestionNumber();
        startTimer();
        nextButton.style.display = "block";``

        if (currentQuestionIndex === 0){
            prevButton.style.display = "none";
        }
    }
});

for (let i = 0; i < answerButton.length; i++){
    answerButton[i].addEventListener("click", function() {
        if (questions[currentQuestionIndex].answers[i].correct){
            answerButton[i].classList.add("correct");
            score++;
        }else{
            answerButton[i].classList.add("incorrect");
        }
        for (let j = 0; j < answerButton.length; j++){
            answerButton[j].disabled = true;
        }
    });
}

let timeLeft = 10;
let timerInterval;

function startTimer() {
    clearInterval(timerInterval);
    timeLeft = 10;
    timer.textContent = timeLeft;

    timerInterval = setInterval(function() {
        timeLeft--;
        timer.textContent = timeLeft;
        if (timeLeft <= 0){
            clearInterval(timerInterval);
            for (let i = 0; i < answerButton.length; i++){
                answerButton[i].disabled = true;
            }
            if (currentQuestionIndex < questions.length - 1){
                nextButton.click();
            }else{
                restartButton.style.display = "block";
                nextButton.style.display = "none";
                prevButton.style.display = "none";
                questionElement.styel.display = "none";
                answerContainer.style.display = "none";
                questionNumber.style.display = "none";
                timer.style.display = "none";
                progressBar.style.display = "none";
                result.style.display = "block";
                navigationButtons.style.display = "none";
                finalScore.textContent = `${score}/ ${questions.length}`;
                
            }
        }
    }, 1000);

}

restartButton.addEventListener("click", function () {
    currentQuestionIndex = 0;
    score = 0;
    questionElement.style.display = "none";
    answerContainer.style.display = "none";
    questionNumber.style.display = "none";
    timer.style.display = "none";
    progressBar.style.display = "none";
    navigationButtons.style.display = "none";

    result.style.display = "none";
    restartButton.style.display = "none";
    startButton.style.display = "block";

});
