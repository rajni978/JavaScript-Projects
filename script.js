let inputText = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");

let tasks = [];

function addTask() {

    let List = inputText.value.trim();

    if (List === "") {
        alert("Please enter a task");
        return;
    }

    let taskObject = {
        text: List,
        completed: false
    };

    tasks.push(taskObject);

    renderTask();

    inputText.value = "";
}

function renderTask() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        let li = document.createElement("li");
        li.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.addEventListener("click", function() {
            tasks[index].completed = !tasks[index].completed;
            renderTask();
        });

        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "X";

        deleteBtn.addEventListener("click", function(event) {
            event.stopPropagation();
            tasks.splice(index, 1);
            renderTask();
        });

        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

addBtn.addEventListener("click", function() {
    addTask();
});

inputText.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

