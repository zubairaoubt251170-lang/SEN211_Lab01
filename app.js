// Get HTML elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");
const errorMessage = document.getElementById("errorMessage");

// Store tasks
let tasks = [];

// Function to display tasks
function displayTasks() {
    taskList.innerHTML = "";

    let selectedFilter = filter.value;

    for (let i = 0; i < tasks.length; i++) {

        let task = tasks[i];

        if (selectedFilter === "pending" && task.completed) {
            continue;
        }

        if (selectedFilter === "completed" && !task.completed) {
            continue;
        }

        let li = document.createElement("li");

        let taskName = document.createElement("span");
        taskName.textContent = task.title;

        if (task.completed) {
            taskName.style.textDecoration = "line-through";
        }

        let completeButton = document.createElement("button");
        completeButton.textContent = task.completed ? "Undo" : "Complete";

        completeButton.addEventListener("click", function() {
            task.completed = !task.completed;
            displayTasks();
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            tasks = tasks.filter(function(item) {
                return item !== task;
            });

            displayTasks();
        });

        li.appendChild(taskName);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    }
}

// Function to add a task
function addTask() {
    let taskName = taskInput.value.trim();

    if (taskName === "") {
        errorMessage.textContent = "Please enter a task.";
        return;
    }

    errorMessage.textContent = "";

    let newTask = {
        title: taskName,
        completed: false
    };

    tasks.push(newTask);

    taskInput.value = "";

    displayTasks();
}

// Add button event
addButton.addEventListener("click", addTask);

// Filter event
filter.addEventListener("change", displayTasks);