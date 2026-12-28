
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const message = document.getElementById("message");
const filterBtns = document.querySelectorAll(".filterBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task) => {
        const li = document.createElement("li");
        li.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.addEventListener("click", () => {
            task.completed = !task.completed;

            saveTasks();
            renderTasks();
        });

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", (event) => {
            event.stopPropagation();

            tasks = tasks.filter((item) => item.id !== task.id);

            saveTasks();
            renderTasks();
        });

        li.append(deleteBtn);
        taskList.append(li);
    });
}

taskForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const inputValue = taskInput.value.trim();

    if (inputValue === "") {
        alert("Please enter a task");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: inputValue,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();

    taskInput.value = "";
});

filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const filter = btn.dataset.filter;

        const taskElements = taskList.querySelectorAll("li");

        taskElements.forEach((li, index) => {
            const task = tasks[index];

            if (filter === "all") {
                li.style.display = "";
            }
            else if (filter === "completed") {
                li.style.display = task.completed ? "" : "none";
            }
            else if (filter === "pending") {
                li.style.display = task.completed ? "none" : "";
            }
        });
    });
});

renderTasks();
