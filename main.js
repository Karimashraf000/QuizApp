const activeTab = document.querySelector("#active");
const startButton = document.querySelector("#start-quiz");
const quizTab = document.querySelector("#quiz");
const questionText = document.querySelector(".question-text");
const questionNumber = document.querySelector("#current-question");
const scoreElement = document.querySelector("#score");
const answerButtons = document.querySelector("#answer-buttons");
const resetButton = document.querySelector("#reset-quiz");
const totalQ = document.querySelector("#num-of-Q");

const quiz = [
  { question: "What is 2 + 2?", options: ["3", "4", "5"], answer: "4" },
  {
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris"],
    answer: "Paris",
  },
  {
    question: "Who was the first President of the United States?",
    options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson"],
    answer: "George Washington",
  },
  {
    question: "What year did World War II end?",
    options: ["1945", "1939", "1918"],
    answer: "1945",
  },
  {
    question: "Which empire built the Colosseum?",
    options: ["Greek", "Roman", "Persian"],
    answer: "Roman",
  }
];

let currentQuestionIndex = 0;
let scoreCount = 0;

if (!quiz || !Array.isArray(quiz) || quiz.length === 0) {
  console.error("No quiz data available or quiz is not an array");
  alert("Error: No quiz data available");
  throw new Error("Quiz data error");
}

if (totalQ) {
  totalQ.textContent = quiz.length;
}

startButton.addEventListener("click", startQuiz);
resetButton.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  scoreCount = 0;
  activeTab.style.display = "none";
  quizTab.style.display = "flex";
  resetButton.style.display = "none";
  showQuestion();
}

function showQuestion() {
  const currentQuestion = quiz[currentQuestionIndex];
  questionText.textContent = currentQuestion.question;
  questionNumber.textContent = currentQuestionIndex + 1;
  scoreElement.textContent = `Score: ${scoreCount}`;
  answerButtons.innerHTML = "";

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.textContent = option;
    button.classList.add("option-btn");
    button.type = "button";
    button.addEventListener("click", () =>
      selectAnswer(option, currentQuestion.answer, button)
    );
    answerButtons.appendChild(button);
  });
}

function selectAnswer(selectedOption, correctAnswer, button) {
  const isCorrect = selectedOption === correctAnswer;
  if (isCorrect) {
    scoreCount++;
    button.classList.add("correct");
  } else {
    button.classList.add("incorrect");
  }

  Array.from(answerButtons.children).forEach((btn) => {
    btn.disabled = true;
    if (btn.textContent === correctAnswer && !isCorrect) {
      btn.classList.add("correct");
    }
  });

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quiz.length) {
      showQuestion();
    } else {
      endQuiz();
    }
  }, 1000);
}

function endQuiz() {
  quizTab.style.display = "none";
  activeTab.style.display = "flex";
  resetButton.style.display = "block";
  alert(`Quiz finished! Your score: ${scoreCount}/${quiz.length}`);
}
