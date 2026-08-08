const flashcards = [
    {question : "What does HTML stand for?", answer : "HyperText Markup Language"},
    {question: "Which CSS property is used to change text color?", answer: "color"},
    {question: "What is the result of '2' + 2 in JavaScript?", answer: "'22'"},
    {question: "Which array method adds an element to the end of an array?", answer: "push()"},
    {question: "What keyword declares a variable that cannot be reassigned?", answer: "const"},
    {question: "What method selects an HTML element by its ID in JavaScript?", answer: "document.getElementById()"},
];

let currentIndex = 0;
let isShowingAnswer = false;

const cardLabel = document.querySelector("#card-label");
const cardText = document.querySelector("#card-text");
const previousBtn = document.querySelector("#previous-btn");
const flipBtn = document.querySelector("#flip-btn");
const nextBtn = document.querySelector("#next-btn");
const progress = document.querySelector("#progress");
const flashcard = document.querySelector(".flashcard");


function renderCard() {
  const currentCard = flashcards[currentIndex];

  if (isShowingAnswer) {
    cardLabel.textContent = "Answer";
    cardText.textContent = currentCard.answer;
    flipBtn.textContent = "Show Question";
  } else {
    cardLabel.textContent = "Question";
    cardText.textContent = currentCard.question;
    flipBtn.textContent = "Show Answer";
  }

  progress.textContent = `Card ${currentIndex + 1} of ${flashcards.length}`;
}

function flipCard() {
  isShowingAnswer = !isShowingAnswer;
  renderCard();
}

function nextCard() {
  if (currentIndex < flashcards.length - 1) {
    currentIndex++;
    isShowingAnswer = false;
    renderCard();
  }
}

function prevCard() {
  if (currentIndex > 0) {
    currentIndex--;
    isShowingAnswer = false;
    renderCard();
  }
}


flipBtn.addEventListener("click", flipCard);
flashcard.addEventListener("click", flipCard);
nextBtn.addEventListener("click", nextCard);
previousBtn.addEventListener("click", prevCard);

renderCard();