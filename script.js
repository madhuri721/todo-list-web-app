const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const priority = document.getElementById("priority");
const counter = document.getElementById("counter");
const darkMode = document.getElementById("darkMode");

function updateCounter() {
    counter.textContent = "Total Tasks: " + taskList.children.length;
}

addBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    const level = priority.value;

    li.innerHTML =
        '<span class="' + level.toLowerCase() + '">[' +
        level + '] ' + taskText +
        '</span> <button class="complete">Done</button> <button class="delete">Delete</button>';

    taskList.appendChild(li);

    taskInput.value = "";

    li.querySelector(".complete").addEventListener("click", function () {
        li.classList.toggle("completed");
    });

    li.querySelector(".delete").addEventListener("click", function () {
        li.remove();
        updateCounter();
    });

    updateCounter();
});

darkMode.addEventListener("click", function () {
    document.body.classList.toggle("dark");
});