var users = [];

var quiz = [
  {
    question: "JavaScript is?",
    options: ["Language", "Car", "Animal"],
    correct: 0
  },
  {
    question: "HTML stands for?",
    options: ["Hyper Text Markup Language", "Home Tool", "None"],
    correct: 0
  },
  {
    question: "CSS is used for?",
    options: ["Styling", "Cooking", "Driving"],
    correct: 0
  }
];

var currentQuestion = 0;
var score = 0;


function showLogin() {
  document.getElementById("loginForm").style.display = "block" ;
  document.getElementById("signupForm").style.display = "none";
}

function showSignup() {
  document.getElementById("loginForm").style.display = "none";
  document.getElementById("signupForm").style.display = "block";

}

function signup() {
  var email = document.getElementById("signupEmail").style.backgroundColor="#324C5D";
  var pass = document.getElementById("signupPass").style.color="white";
}

function signup() {
  var email = document.getElementById("signupEmail").value;
  var pass = document.getElementById("signupPass").value;

  var user = { email, pass };
  users.push(user);

  alert("Signup Successful 🎉");
  showStart();
}


function login() {
  var email = document.getElementById("loginEmail").value;
  var pass = document.getElementById("loginPass").value;

  for (var u of users) {
    if (u.email === email && u.pass === pass) {
      alert("Login Successful ✅");
      showStart();
      return;
    }
  }

  alert("Login Successful ✅");
}


function showStart() {
  var card = document.getElementById("card");

  card.innerHTML = `
    <h2>Welcome 🎉</h2>
    <button onclick="startQuiz()">Start Quiz</button>
  `;
}


function startQuiz() {
  var card = document.getElementById("card");

  currentQuestion = 0;
  score = 0;

  card.innerHTML = `
    <h2 id="question"></h2>
    <div id="options"></div>
    <button onclick="nextQuestion()">Next</button>
  `;

  showQuestion();
}


function showQuestion() {
  var q = quiz[currentQuestion];

  document.getElementById("question").innerText = q.question;

  var html = "";
  for (var i = 0; i < q.options.length; i++) {
    html += `<div class="option" onclick="checkAnswer(${i})">${q.options[i]}</div>`;
  }

  document.getElementById("options").innerHTML = html;
}


function checkAnswer(i) {
  if (i === quiz[currentQuestion].correct) {
    score++;
  }
}


function nextQuestion() {
  currentQuestion++;

  if (currentQuestion < quiz.length) {
    showQuestion();
  } else {
    showResult();
  }
}


function showResult() {
  var card = document.getElementById("card");

  card.innerHTML = `
    <h2>Your Score: ${score}/${quiz.length}</h2>
    <button onclick="location.reload()">Restart</button>
  `;
}