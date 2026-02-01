const app = document.getElementById("app");
const navMenu = document.getElementById("navMenu");
let timer;

/*NAVBAR TOGGLE*/
function toggleMenu() {
  navMenu.classList.toggle("active");
}

function closeMenu() {
  navMenu.classList.remove("active");
}

/* INITIAL LOAD */
showHome();

/* HOME*/
function showHome() {
  clearInterval(timer);
  closeMenu();
  app.innerHTML = `
    <h1>Welcome to QuizNwin</h1>
    <p class="subtitle">
      Learn • Practice • Improve <br>
      Choose your class and subject to enhance your skills and knowledge.
    </p>
    <button onclick="showCourses()">Start Learning</button>
  `;
}

/*COURSES*/
function showCourses() {
  clearInterval(timer);
  closeMenu();
  app.innerHTML = `
    <h2>Select Your Class</h2>
    <div class="card-grid">
      <div class="card" onclick="selectClass('Class 6')"><h3>Class 6</h3></div>
      <div class="card" onclick="selectClass('Class 7')"><h3>Class 7</h3></div>
      <div class="card" onclick="selectClass('Class 8')"><h3>Class 8</h3></div>
    </div>
  `;
}

/*SUBJECT SELECT*/
function selectClass(cls) {
  clearInterval(timer);
  closeMenu();
  app.innerHTML = `
    <h2>${cls} – Choose Subject</h2>
    <div class="card-grid">
      <div class="card" onclick="startQuiz('${cls}','Science')"><h3>Science</h3></div>
      <div class="card" onclick="startQuiz('${cls}','Maths')"><h3>Maths</h3></div>
      <div class="card" onclick="startQuiz('${cls}','English')"><h3>English</h3></div>
      <div class="card" onclick="startQuiz('${cls}','Computer')"><h3>Computer</h3></div>
      <div class="card" onclick="startQuiz('${cls}','Programming')"><h3>Programming</h3></div>
    </div>
  `;
}

/*ABOUT*/
function showAbout() {
  clearInterval(timer);
  closeMenu();
  app.innerHTML = `
    <h2>About QuizNwin</h2>
    <p class="subtitle">
      QuizNwin is a responsive e-learning quiz platform designed to improve
      student knowledge through practice-based learning, instant feedback,
      and performance tracking.
    </p>
  `;
}

/*CONTACT*/
function showContact() {
  clearInterval(timer);
  closeMenu();
  app.innerHTML = `
    <h2>Contact Us</h2>
    <p>Email: support@quiznwin.com</p>
    <p>Designed for all devices 📱💻</p>
  `;
}

/*STORAGE*/
function getQuizzes() {
  return JSON.parse(localStorage.getItem("quizzes")) || {};
}

function saveQuizzes(data) {
  localStorage.setItem("quizzes", JSON.stringify(data));
}

/*INSTRUCTOR*/
function showAdmin() {
  clearInterval(timer);
  closeMenu();
  app.innerHTML = `
    <h2>Instructor Dashboard</h2>

    <select id="cls">
      <option>Class 6</option>
      <option>Class 7</option>
      <option>Class 8</option>
    </select>

    <select id="sub">
      <option>Science</option>
      <option>Maths</option>
      <option>English</option>
      <option>Computer</option>
      <option>Programming</option>
    </select>

    <input id="q" placeholder="Question">
    <input id="o1" placeholder="Option 1">
    <input id="o2" placeholder="Option 2">
    <input id="o3" placeholder="Option 3">
    <input id="o4" placeholder="Option 4">
    <input id="ans" placeholder="Correct Answer">

    <button onclick="saveQuiz()">Save Quiz</button>
  `;
}

function saveQuiz() {
  const data = getQuizzes();
  const key = `${cls.value}-${sub.value}`;

  if (!q.value || !ans.value) {
    alert("Please fill required fields");
    return;
  }

  const quiz = {
    q: q.value,
    o: [o1.value, o2.value, o3.value, o4.value],
    a: ans.value
  };

  data[key] = data[key] || [];
  data[key].push(quiz);
  saveQuizzes(data);

  alert("Quiz saved successfully ✅");
}

/*QUIZ LOGIC*/
function startQuiz(cls, sub) {
  clearInterval(timer);
  closeMenu();

  const data = getQuizzes();
  const key = `${cls}-${sub}`;

  if (!data[key] || data[key].length === 0) {
    app.innerHTML = `<h2>No quiz available for ${cls} - ${sub}</h2>`;
    return;
  }

  let index = 0, score = 0, timeLeft = 30;

  function startTimer() {
    clearInterval(timer);
    timeLeft = 30;

    timer = setInterval(() => {
      const t = document.getElementById("time");
      if (t) t.innerText = timeLeft + "s";
      timeLeft--;
      if (timeLeft < 0) {
        clearInterval(timer);
        index++;
        loadQuestion();
      }
    }, 1000);
  }

  function loadQuestion() {
    if (index >= data[key].length) {
      clearInterval(timer);
      const percent = Math.round((score / data[key].length) * 100);

      const badge =
        percent >= 80 ? "🏆 Master Learner" :
        percent >= 60 ? "🎯 Skill Builder" :
        "📘 Beginner";

      app.innerHTML = `
        <h2>${cls} - ${sub} Completed</h2>
        <p>Score: ${score}/${data[key].length}</p>
        <p>Accuracy: ${percent}%</p>
        <h3>${badge}</h3>
        <button onclick="selectClass('${cls}')">Change Subject</button>
        <button onclick="startQuiz('${cls}','${sub}')">Retry</button>
      `;
      return;
    }

    const q = data[key][index];
    const progress = ((index + 1) / data[key].length) * 100;

    app.innerHTML = `
      <h2>${cls} - ${sub}</h2>
      <div class="progress"><div class="progress-fill" style="width:${progress}%"></div></div>
      <p>Question ${index + 1} of ${data[key].length}</p>
      <p>⏱ Time Left: <span id="time">30s</span></p>
      <h3>${q.q}</h3>
    `;

    startTimer();

    q.o.forEach(opt => {
      if (opt) {
        const btn = document.createElement("button");
        btn.className = "option";
        btn.innerText = opt;
        btn.onclick = () => {
          clearInterval(timer);
          if (opt === q.a) score++;
          index++;
          loadQuestion();
        };
        app.appendChild(btn);
      }
    });
  }

  loadQuestion();
}
