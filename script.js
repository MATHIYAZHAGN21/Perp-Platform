let user = null;
let quizData = {};
let currentQuiz = [];
let currentIndex = 0;
let score = 0;

const QUIZZES = {
  HTML: [
    { q: "HTML stands for?", options: ["Hyper Text Markup Language","High Text Machine Language","Hyper Transfer"], ans: 0 },
    { q: "Which tag is used for link?", options: ["<a>","<link>","<p>"], ans: 0 },
  ],
  CSS: [
    { q: "CSS stands for?", options: ["Cascading Style Sheets","Creative Style System","Color Style Syntax"], ans: 0 },
    { q: "Which property for text color?", options: ["color","font-color","text-color"], ans: 0 },
  ],
  JavaScript: [
    { q: "JS is used for?", options: ["Styling","Structure","Interactivity"], ans: 2 },
    { q: "Which keyword declares variable?", options: ["var","loop","def"], ans: 0 },
  ]
};

function login(){
  const name = document.getElementById("username").value.trim();
  if(!name) return alert("Enter your name!");
  user = name;
  localStorage.setItem("user", name);

  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("dashboardSection").classList.remove("hidden");
  document.getElementById("userDisplay").innerText = user;

  updateTracker();
}

function logout(){
  localStorage.clear();
  location.reload();
}

function updateTracker(){
  const taken = Number(localStorage.getItem("taken") || 0);
  const correct = Number(localStorage.getItem("correct") || 0);
  document.getElementById("totalTaken").innerText = taken;
  document.getElementById("totalCorrect").innerText = correct;
}

function openQuiz(subject){
  currentQuiz = QUIZZES[subject];
  currentIndex = 0;
  score = 0;

  document.getElementById("dashboardSection").classList.add("hidden");
  document.getElementById("quizSection").classList.remove("hidden");
  document.getElementById("quizTitle").innerText = subject + " Quiz";

  renderQuestion();
}

function renderQuestion(){
  const qObj = currentQuiz[currentIndex];
  document.getElementById("questionText").innerText = qObj.q;
  document.getElementById("progress").innerText = `Question ${currentIndex+1} / ${currentQuiz.length}`;

  const optionsDiv = document.getElementById("options");
  optionsDiv.innerHTML = "";

  qObj.options.forEach((opt, idx)=>{
    const btn = document.createElement("div");
    btn.className = "option";
    btn.innerText = opt;
    btn.onclick = ()=> selectAnswer(idx, btn);
    optionsDiv.appendChild(btn);
  });
}

let answered = false;
function selectAnswer(idx, btn){
  if(answered) return;
  answered = true;

  const qObj = currentQuiz[currentIndex];
  const all = document.querySelectorAll(".option");

  all.forEach((o,i)=>{
    if(i === qObj.ans) o.classList.add("correct");
    if(i === idx && idx !== qObj.ans) o.classList.add("wrong");
  });

  if(idx === qObj.ans) score++;
}

function nextQuestion(){
  if(!answered) return alert("Select an answer first!");
  answered = false;
  currentIndex++;

  if(currentIndex < currentQuiz.length){
    renderQuestion();
  } else {
    saveScore();
    alert(`Quiz Completed ✅ Score: ${score}/${currentQuiz.length}`);
    backToDashboard();
  }
}

function saveScore(){
  let taken = Number(localStorage.getItem("taken") || 0);
  let correct = Number(localStorage.getItem("correct") || 0);
  taken++;
  correct += score;
  localStorage.setItem("taken", taken);
  localStorage.setItem("correct", correct);
}

function backToDashboard(){
  document.getElementById("quizSection").classList.add("hidden");
  document.getElementById("dashboardSection").classList.remove("hidden");
  updateTracker();
}

(function init(){
  const saved = localStorage.getItem("user");
  if(saved){
    user = saved;
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("dashboardSection").classList.remove("hidden");
    document.getElementById("userDisplay").innerText = user;
    updateTracker();
  }
})();
