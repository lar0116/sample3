let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
let delBtn = document.getElementById("delBtn");
let message = document.getElementById("message");
let listBox = document.getElementById("listBox");
let totalCount = document.getElementById("totalCount");
let doneCount = document.getElementById("doneCount");


function updateCount() {
    let items = document.querySelectorAll(".task-item");
    let doneItems = document.querySelectorAll(".task-item.done");
    totalCount.innerHTML = items.length;
    doneCount.innerHTML = doneItems.length;
}


function addItem() {
    let inputValue = taskInput.value.trim();
    if (inputValue === "") {
        message.innerText = "Please enter a task.";
        return;
    }
    message.innerText = "";
    let li = document.createElement("li");
    li.textContent = inputValue;
    li.className = "task-item";
    li.style.padding = "8px";
    li.style.marginBottom = "6px";
    li.style.background = "#e2e8f0";
    li.style.borderRadius = "6px";
    li.style.cursor = "pointer";

    li.addEventListener("click", function () {
        li.classList.toggle("done");
        updateCount();
    });
    
    taskList.append(li);
    taskInput.value = "";
    updateCount();
}
addBtn.addEventListener("click", addItem);


function delItem() {
    let items = document.querySelectorAll(".task-item");
    if (items.length === 0) {
        message.innerText = "No items to delete.";
        return;
    }
    message.innerText = "";
    let last = items[items.length - 1];
    taskList.removeChild(last);
    updateCount();
}
delBtn.addEventListener("click", delItem);

updateCount();
