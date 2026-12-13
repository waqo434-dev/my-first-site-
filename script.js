// Language Toggle
const langBtn = document.getElementById("lang-btn");
const greeting = document.getElementById("greeting");
const intro = document.getElementById("intro");
const aboutHeading = document.getElementById("about-heading");
const bio = document.getElementById("bio");

let isSwahili = false;

langBtn.addEventListener("click", function () {
  if (!isSwahili) {
    greeting.textContent = "Habari, dunia!";
    intro.textContent = "Huu ni ukurasa wangu wa kwanza wa wavuti.";
    aboutHeading.textContent = "Kunihusu";
    bio.textContent = "Ninazungumza Kiingereza na Kiswahili, na ninajifunza kuandika kodi.";
    langBtn.textContent = "Switch to English";
    isSwahili = true;
  } else {
    greeting.textContent = "Hello, world!";
    intro.textContent = "This is my first web page.";
    aboutHeading.textContent = "About me";
    bio.textContent = "I speak English and Kiswahili, and I'm learning to code.";
    langBtn.textContent = "Badili kwenda Kiswahili";
    isSwahili = false;
  }
});

// Dark Mode Toggle (Saved in localStorage)
const themeBtn = document.getElementById("theme-btn");
const THEME_KEY = "my_first_site_theme";

if (localStorage.getItem(THEME_KEY) === "dark") {
  document.body.classList.add("dark-mode");
  themeBtn.textContent = "Light Mode";
}

themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeBtn.textContent = "Light Mode";
    localStorage.setItem(THEME_KEY, "dark");
  } else {
    themeBtn.textContent = "Dark Mode";
    localStorage.setItem(THEME_KEY, "light");
  }
});

// Live Quote Fetcher
const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const newQuoteBtn = document.getElementById("new-quote-btn");

const fallbackQuotes = [
  { content: "First, solve the problem. Then, write the code.", author: "John Johnson" },
  { content: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.", author: "Martin Fowler" },
  { content: "Consistency beats intensity when learning a new craft.", author: "Practice Note" }
];

function showFallbackQuote() {
  const random = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
  quoteText.textContent = `"${random.content}"`;
  quoteAuthor.textContent = `— ${random.author}`;
}

async function loadQuote() {
  quoteText.textContent = "Loading a quote...";
  quoteAuthor.textContent = "";

  try {
    const response = await fetch("https://dummyjson.com/quotes/random");
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    const data = await response.json();
    quoteText.textContent = `"${data.quote}"`;
    quoteAuthor.textContent = `— ${data.author}`;
  } catch (error) {
    showFallbackQuote();
  }
}

newQuoteBtn.addEventListener("click", loadQuote);
loadQuote();

// Quick Web Quiz
const quizQuestions = [
  {
    question: "Which language controls the visual styling and layout of a web page?",
    options: ["HTML", "CSS", "SQL"],
    answer: 1
  },
  {
    question: "Which browser feature keeps data saved even after refreshing the page?",
    options: ["localStorage", "console.log", "alert()"],
    answer: 0
  },
  {
    question: "What does event.preventDefault() do when submitting a form in JavaScript?",
    options: ["Deletes the form", "Stops the default page reload", "Styles the button"],
    answer: 1
  }
];

const quizProgress = document.getElementById("quiz-progress");
const quizQuestionEl = document.getElementById("quiz-question");
const quizOptionsEl = document.getElementById("quiz-options");
const quizFeedbackEl = document.getElementById("quiz-feedback");
const quizRestartBtn = document.getElementById("quiz-restart-btn");

let currentQuestionIndex = 0;
let score = 0;
let answeredCurrent = false;

function renderQuestion() {
  const current = quizQuestions[currentQuestionIndex];
  answeredCurrent = false;
  quizRestartBtn.hidden = true;
  quizFeedbackEl.textContent = "";
  quizProgress.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length} | Score: ${score}`;
  quizQuestionEl.textContent = current.question;
  quizOptionsEl.innerHTML = "";

  current.options.forEach(function (optionText, idx) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-option-btn";
    btn.textContent = optionText;

    btn.addEventListener("click", function () {
      if (answeredCurrent) return;
      answeredCurrent = true;

      if (idx === current.answer) {
        score++;
        quizFeedbackEl.textContent = "Correct!";
      } else {
        quizFeedbackEl.textContent = `Not quite — correct answer: ${current.options[current.answer]}`;
      }

      quizProgress.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length} | Score: ${score}`;

      setTimeout(function () {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizQuestions.length) {
          renderQuestion();
        } else {
          quizQuestionEl.textContent = "Quiz complete!";
          quizOptionsEl.innerHTML = "";
          quizProgress.textContent = `Final Score: ${score} / ${quizQuestions.length}`;
          quizFeedbackEl.textContent = score === quizQuestions.length
            ? "Awesome job—you got every single one!"
            : "Nice work practicing! Want to try again?";
          quizRestartBtn.hidden = false;
        }
      }, 900);
    });

    quizOptionsEl.appendChild(btn);
  });
}

quizRestartBtn.addEventListener("click", function () {
  currentQuestionIndex = 0;
  score = 0;
  renderQuestion();
});

renderQuestion();

// Visitor Shoutouts with localStorage & Delete
const shoutoutForm = document.getElementById("shoutout-form");
const shoutoutInput = document.getElementById("shoutout-input");
const shoutoutList = document.getElementById("shoutout-list");

const STORAGE_KEY = "my_first_site_shoutouts";
let shoutouts = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function saveShoutouts() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(shoutouts));
}

function renderShoutouts() {
  shoutoutList.innerHTML = "";

  shoutouts.forEach(function (noteText, index) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = noteText;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "×";
    deleteBtn.setAttribute("aria-label", "Delete note");

    deleteBtn.addEventListener("click", function () {
      shoutouts.splice(index, 1);
      saveShoutouts();
      renderShoutouts();
    });

    li.appendChild(span);
    li.appendChild(deleteBtn);
    shoutoutList.appendChild(li);
  });
}

shoutoutForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const text = shoutoutInput.value.trim();
  if (text === "") return;

  shoutouts.push(text);
  saveShoutouts();
  renderShoutouts();

  shoutoutInput.value = "";
  shoutoutInput.focus();
});

renderShoutouts();