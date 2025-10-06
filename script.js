let questions = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 180 * 60;

function startTest() {
  fetch("questions.json")
    .then(res => res.json())
    .then(data => {
      questions = shuffleArray(data).slice(0, 80);
      document.getElementById("start-screen").style.display = "none";
      document.getElementById("test-screen").style.display = "block";
      startTimer();
      showQuestion();
    });
}

function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    document.getElementById("timer").textContent = `Time Left: ${minutes}:${seconds.toString().padStart(2, '0')}`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      endTest();
    }
  }, 1000);
}

function showQuestion() {
  const q = questions[currentQuestion];
  document.getElementById("progress").textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  const container = document.getElementById("question-container");
  container.innerHTML = `<p>${q.question}</p>`;
  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.onclick = () => checkAnswer(opt, q.answer, q.explanation, btn);
    container.appendChild(btn);
  });
}

function checkAnswer(selected, correct, explanation, btn) {
  const buttons = document.querySelectorAll("#question-container button");
  buttons.forEach(b => {
    b.disabled = true;
    if (b.textContent === correct) b.classList.add("correct");
    if (b.textContent === selected && selected !== correct) b.classList.add("incorrect");
  });
  if (selected === correct) score++;
  const exp = document.createElement("p");
  exp.textContent = "Explanation: " + explanation;
  document.getElementById("question-container").appendChild(exp);
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    endTest();
  }
}

function endTest() {
  clearInterval(timer);
  document.getElementById("test-screen").style.display = "none";
  document.getElementById("result-screen").style.display = "block";
  document.getElementById("statistics").innerHTML = `
    <p>Total Questions: ${questions.length}</p>
    <p>Correct Answers: ${score}</p>
    <p>Score: ${(score / questions.length * 100).toFixed(2)}%</p>
  `;
}

function restartTest() {
  location.reload();
}

function shuffleArray(array) {
  return array.sort(() => Math.random() - 0.5);
}