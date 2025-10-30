// ===============================
// 🎯 إدارة المهام
// ===============================
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");

window.onload = () => {
  loadTasks();
  showQuote(); // يبدأ الاقتباس أول ما الصفحة تفتح
};

// ✅ إضافة مهمة جديدة
addButton?.addEventListener("click", addTask);
taskInput?.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const text = taskInput.value.trim();
  if (text === "") return;

  const li = document.createElement("li");
  li.textContent = text;

  // أزرار التحكم
  const doneBtn = document.createElement("button");
  doneBtn.textContent = "تم";
  doneBtn.className = "done-btn";
  doneBtn.onclick = () => {
    li.classList.toggle("completed");
    saveTasks();
  };

  const delBtn = document.createElement("button");
  delBtn.textContent = "حذف";
  delBtn.className = "delete-btn";
  delBtn.onclick = () => {
    li.remove();
    saveTasks();
  };

  const btnContainer = document.createElement("div");
  btnContainer.className = "btns";
  btnContainer.append(doneBtn, delBtn);

  li.appendChild(btnContainer);
  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    tasks.push({
      text: li.childNodes[0].textContent.trim(),
      done: li.classList.contains("completed"),
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks") || "[]");
  taskList.innerHTML = "";
  saved.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.text;
    if (task.done) li.classList.add("completed");

    const doneBtn = document.createElement("button");
    doneBtn.textContent = "تم";
    doneBtn.className = "done-btn";
    doneBtn.onclick = () => {
      li.classList.toggle("completed");
      saveTasks();
    };

    const delBtn = document.createElement("button");
    delBtn.textContent = "حذف";
    delBtn.className = "delete-btn";
    delBtn.onclick = () => {
      li.remove();
      saveTasks();
    };

    const btnContainer = document.createElement("div");
    btnContainer.className = "btns";
    btnContainer.append(doneBtn, delBtn);

    li.appendChild(btnContainer);
    taskList.appendChild(li);
  });
}

// ===============================
// ⏱️ مؤقت التركيز
// ===============================
let timer;
let timeLeft = 0;

function setCustomTime() {
  const input = prompt("⏱️ أدخل عدد الدقائق:");
  const minutes = parseInt(input);
  if (isNaN(minutes) || minutes <= 0) return;
  timeLeft = minutes * 60;
  updateDisplay();
  startTimer();
}

function startTimer() {
  clearInterval(timer);
  timer = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
      updateDisplay();
    } else {
      clearInterval(timer);
      alert("⏰ انتهى الوقت!");
    }
  }, 1000);
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 0;
  updateDisplay();
}

function updateDisplay() {
  const display = document.getElementById("time");
  if (!display) return;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  display.textContent = `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// ===============================
// 💡 الجمل التحفيزية
// ===============================
const quotes = [
  "ابدأ بخطوة، حتى لو صغيرة، فالمسافات الطويلة تبدأ بخطوة واحدة.",
  "الفشل الحقيقي هو أن تتوقف عن المحاولة.",
  "كل لحظة جديدة فرصة لبداية جديدة.",
  "ضع هدفك أمامك ولا تلتفت للخلف.",
  "اليوم الذي لا تتقدم فيه هو يوم ضاع من عمرك.",
  "النجاح لا يأتي صدفة، بل يأتي بالإصرار والتخطيط.",
  "كل إنجاز كان فكرة صغيرة آمن بها صاحبها.",
  "ابدأ الآن، الوقت لن يكون مناسبًا أكثر من هذا.",
  "الفوز لا يعني أنك الأفضل، بل أنك لم تستسلم.",
  "من أراد الوصول سيجد طريقًا، ومن لم يُرد سيجد عذرًا.",
  "احلم، خطط، نفّذ، وكرر حتى تصل.",
  "أنت المسؤول عن تطوير نفسك، لا أحد غيرك.",
  "كل ثانية تمر هي فرصة لتكون أقوى.",
  "لا تجعل الخوف يمنعك من المحاولة.",
  "من لا يتقدم، يتراجع.",
  "التركيز مفتاح الإنتاج.",
  "احترم وقتك، فهو رأس مالك الحقيقي.",
  "اجعل كل يوم أفضل من الذي قبله.",
  "الانضباط أقوى من الحافز.",
  "ابدأ بما تستطيع، بما تملك، ومن حيث أنت."
];

const quoteElement = document.getElementById("quote");
let currentIndex = parseInt(localStorage.getItem("lastQuoteIndex")) || 0;

function showQuote() {
  if (!quoteElement) return;
  quoteElement.classList.remove("show");
  setTimeout(() => {
    quoteElement.textContent = quotes[currentIndex];
    quoteElement.classList.add("show");
  }, 300);

  currentIndex = (currentIndex + 1) % quotes.length;
  localStorage.setItem("lastQuoteIndex", currentIndex);
}

// يتغير كل 10 ثواني
setInterval(showQuote, 10000);

// زر اقتباس جديد
function newQuote() {
  showQuote();
}

// ===============================
// 🌙 الوضع الداكن
// ===============================
const body = document.body;
const toggle = document.getElementById("darkModeToggle");

if (localStorage.getItem("darkMode") === "enabled") {
  body.classList.add("dark");
  toggle.textContent = "☀️ وضع فاتح";
}

toggle?.addEventListener("click", () => {
  body.classList.toggle("dark");
  if (body.classList.contains("dark")) {
    localStorage.setItem("darkMode", "enabled");
    toggle.textContent = "☀️ وضع فاتح";
  } else {
    localStorage.setItem("darkMode", "disabled");
    toggle.textContent = "🌙 وضع داكن";
  }
});
