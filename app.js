const questions = [
  {
    text: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow"],
    correctIndex: 1,
  },
  {
    text: "What would you probably find in your fridge?",
    options: ["Shoes", "Ice Cream", "Books"],
    correctIndex: 1,
  },
  {
    text: "What color are bananas?",
    options: ["Blue", "Yellow", "Red"],
    correctIndex: 1,
  },
  {
    text: "How many stars are in the sky?",
    options: ["Two", "Infinite", "One Hundred"],
    correctIndex: 1,
  },
];

const els = {
  progressBars: document.getElementById("progressBars"),
  questionWrap: document.getElementById("questionWrap"),
  questionText: document.getElementById("questionText"),
  options: document.getElementById("options"),
  backBtn: document.getElementById("backBtn"),
  nextBtn: document.getElementById("nextBtn"),
  submitBtn: document.getElementById("submitBtn"),
  resultWrap: document.getElementById("resultWrap"),
  scoreText: document.getElementById("scoreText"),
  restartBtn: document.getElementById("restartBtn"),
  nameBadge: document.getElementById("nameBadge"),
  nameText: document.getElementById("nameText"),
};

let index = 0;
let selections = new Array(questions.length).fill(null);
let submitted = false;

function init() {
  buildProgress();

  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");
  if (name && String(name).trim()) {
    els.nameText.textContent = String(name).trim();
    els.nameBadge.hidden = false;
  }

  els.backBtn.addEventListener("click", () => go(-1));
  els.nextBtn.addEventListener("click", () => go(1));
  els.submitBtn.addEventListener("click", submit);
  els.restartBtn.addEventListener("click", restart);

  render();
}

function buildProgress() {
  els.progressBars.innerHTML = "";
  for (let i = 0; i < questions.length; i++) {
    const bar = document.createElement("div");
    bar.className = "bar";
    const fill = document.createElement("span");
    bar.appendChild(fill);
    els.progressBars.appendChild(bar);
  }
}

function setProgress() {
  const bars = els.progressBars.querySelectorAll(".bar > span");
  bars.forEach((fill, i) => {
    if (i < index) fill.style.width = "100%";
    else if (i === index) fill.style.width = "65%";
    else fill.style.width = "0%";
  });
}

function render() {
  setProgress();

  if (submitted) {
    els.questionWrap.hidden = true;
    els.resultWrap.hidden = false;
    return;
  }

  els.questionWrap.hidden = false;
  els.resultWrap.hidden = true;

  const q = questions[index];
  els.questionText.textContent = `${index + 1}. ${q.text}`;

  els.options.innerHTML = "";
  q.options.forEach((opt, optIndex) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option";
    btn.setAttribute("role", "radio");
    btn.setAttribute("aria-checked", String(selections[index] === optIndex));
    btn.textContent = opt;
    btn.addEventListener("click", () => {
      selections[index] = optIndex;
      render();
    });
    els.options.appendChild(btn);
  });

  els.backBtn.disabled = index === 0;

  const atLast = index === questions.length - 1;
  els.nextBtn.hidden = atLast;
  els.submitBtn.hidden = !atLast;

  const hasSelection = selections[index] !== null;
  if (atLast) els.submitBtn.disabled = !hasSelection;
  else els.nextBtn.disabled = !hasSelection;
}

function go(delta) {
  if (submitted) return;

  const nextIndex = index + delta;
  if (nextIndex < 0 || nextIndex >= questions.length) return;
  index = nextIndex;
  render();
}

function submit() {
  if (submitted) return;
  if (selections.some((s) => s === null)) return;

  const correct = questions.reduce((acc, q, i) => {
    return acc + (selections[i] === q.correctIndex ? 1 : 0);
  }, 0);

  const pct = Math.round((correct / questions.length) * 100);
  els.scoreText.textContent = `${pct}%`;
  submitted = true;
  setProgressFinal();
  render();
}

function setProgressFinal() {
  const bars = els.progressBars.querySelectorAll(".bar > span");
  bars.forEach((fill) => {
    fill.style.width = "100%";
  });
}

function restart() {
  index = 0;
  selections = new Array(questions.length).fill(null);
  submitted = false;
  render();
}

init();
