const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const delBtn = document.getElementById("delBtn");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const totalCount = document.getElementById("totalCount");
const doneCount = document.getElementById("doneCount");
const listBox = document.getElementById("listBox");

function updateCounters() {
  const items = document.querySelectorAll(".task-item");
  const doneItems = document.querySelectorAll(".task-item.done");
  totalCount.textContent = items.length;
  doneCount.textContent = doneItems.length;
}

function addItem() {
  const text = taskInput.value.trim();

  if (text === "") {
    message.textContent = "Please enter a task.";
    return;
  }

  const li = document.createElement("li");
  li.textContent = text;
  li.className = "task-item";

  li.addEventListener("click", function () {
    li.classList.toggle("done");
    updateCounters();
  });

  taskList.appendChild(li);
  taskInput.value = "";
  message.textContent = "";
  updateCounters();
}

function deleteLast() {
  const items = document.querySelectorAll(".task-item");
  if (items.length > 0) {
    taskList.removeChild(items[items.length - 1]);
    message.textContent = "";
  } else {
    message.textContent = "No items to delete.";
  }
  updateCounters();
}

listBox.addEventListener("mouseenter", function () {
  listBox.style.borderColor = "#2563eb"; 
});
listBox.addEventListener("mouseleave", function () {
  listBox.style.borderColor = "#cbd5e1"; 
});

addBtn.addEventListener("click", addItem);
delBtn.addEventListener("click", deleteLast);

updateCounters();