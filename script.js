// This declaration enables "strict mode", which helps catch common coding mistakes.
"use strict";

// DOM Elements: Get references to all the necessary HTML elements from the index.html file.
// This allows the script to interact with them (e.g., change text, hide/show elements).
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

// This is an array of objects. Each object represents a single quiz question.
const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

// QUIZ STATE VARIABLES: These track the progress of the quiz.
let currentQuestionIndex = 0; // Keeps track of the current question number.
let score = 0; // Stores the user's score.
let answersDisabled = false; // Prevents clicking multiple answers.

// Set the total number of questions and max score on the screen.
totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// EVENT LISTENERS: These wait for user actions.
startButton.addEventListener("click", startQuiz); // "Start" button click.
restartButton.addEventListener("click", restartQuiz); // "Restart" button click.

/**
 * Starts the quiz.
 * Resets score and question index, hides the start screen, shows the quiz screen,
 * and displays the first question.
 */
function startQuiz() {
  // Reset game variables
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  // Switch from the start screen to the quiz screen
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

/**
 * Displays the current question and its answer options.
 */
function showQuestion() {
  // Reset the state to allow answers
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  // Update question number and progress bar
  currentQuestionSpan.textContent = currentQuestionIndex + 1;
  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  // Display the question text
  questionText.textContent = currentQuestion.question;

  // Clear previous answer buttons
  answersContainer.innerHTML = "";

  // Create and display a button for each answer
  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // The 'dataset' property allows you to store custom data on an element.
    // Here, we store whether the answer is correct or not.
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

/**
 * Handles the user's answer selection.
 * @param {Event} event The click event from the answer button.
 */
function selectAnswer(event) {
  // If answers are disabled, do nothing (prevents multiple fast clicks).
  if (answersDisabled) return;

  answersDisabled = true; // Disable further answers for this question.

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Give visual feedback for correct/incorrect answers.
  // Array.from() converts the button collection to an array so we can use forEach.
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct"); // Highlight the correct answer.
    } else if (button === selectedButton) {
      button.classList.add("incorrect"); // Highlight the user's wrong choice.
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  // Wait for 1 second before moving to the next question or showing results.
  setTimeout(() => {
    currentQuestionIndex++;

    // Check if there are more questions
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults(); // End of the quiz
    }
  }, 1000);
}

/**
 * Displays the final results of the quiz.
 */
function showResults() {
  // Switch from the quiz screen to the result screen
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  // Calculate the score percentage and display a custom message.
  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

/**
 * Restarts the quiz from the beginning.
 */
function restartQuiz() {
  resultScreen.classList.remove("active");
  startQuiz(); // Re-initialize the quiz.
}