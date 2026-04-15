const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
const themeToggle = document.getElementById("themeToggle");
const progressFill = document.getElementById("progressFill");

// Dark Mode Toggle
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("dark-mode") ? "dark" : "light",
  );
  updateThemeIcon();
});

function updateThemeIcon() {
  themeToggle.textContent = document.body.classList.contains("dark-mode")
    ? "☀️"
    : "🌙";
}

// Load theme from localStorage
function loadTheme() {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");
  }
  updateThemeIcon();
}

// Add task function
function addTask() {
  if (inputBox.value === "") {
    alert("You must write something!");
  } else {
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    listContainer.appendChild(li);
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    li.appendChild(span);
  }
  inputBox.value = "";
  saveData();
  updateProgress();
}

// Keyboard support - Enter key
inputBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Click event for tasks
listContainer.addEventListener(
  "click",
  function (e) {
    if (e.target.tagName === "LI") {
      e.target.classList.toggle("checked");
      saveData();
      updateProgress();
    } else if (e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
      updateProgress();
    }
  },
  false,
);

// Save data to localStorage
function saveData() {
  localStorage.setItem("data", listContainer.innerHTML);
}

// Show saved tasks
function showTask() {
  listContainer.innerHTML = localStorage.getItem("data") || "";
  updateProgress();

  // Re-attach event listeners to loaded tasks
  const spans = listContainer.querySelectorAll("span");
  spans.forEach((span) => {
    span.addEventListener("click", function () {
      this.parentElement.remove();
      saveData();
      updateProgress();
    });
  });
}

// Update progress bar
function updateProgress() {
  const tasks = listContainer.querySelectorAll("li");
  const completedTasks = listContainer.querySelectorAll("li.checked");

  let percentage = 0;
  if (tasks.length > 0) {
    percentage = (completedTasks.length / tasks.length) * 100;
  }

  progressFill.style.width = percentage + "%";
}

// Initialize on page load
loadTheme();
showTask();
