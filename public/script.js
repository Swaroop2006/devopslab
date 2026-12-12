
const API_URL = "/tasks";

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

// Fetch and display tasks
async function loadTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const tasks = await response.json();

        taskList.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");

            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;

            const taskText = document.createElement("span");
            taskText.textContent = task.task;

            if (task.completed) {
                taskText.style.textDecoration = "line-through";
                taskText.style.color = "#94a3b8";
            }

            checkbox.addEventListener("change", async () => {
                try {
                    const updateResponse = await fetch(
                        `${API_URL}/${task.id}`,
                        {
                            method: "PATCH",
                            headers: {
                                "Content-Type": "application/json"
                            },
                            body: JSON.stringify({
                                completed: checkbox.checked
                            })
                        }
                    );

                    if (!updateResponse.ok) {
                        throw new Error("Failed to update task");
                    }

                    await loadTasks();

                } catch (error) {
                    alert("Could not update task. Please try again.");
                    await loadTasks();
                }
            });

            li.appendChild(checkbox);
            li.appendChild(taskText);
            taskList.appendChild(li);
        });

        totalTasks.textContent = tasks.length;

        completedTasks.textContent =
            tasks.filter(task => task.completed).length;

    } catch (error) {
        console.error("Error loading tasks:", error);
        taskList.textContent = "Unable to load tasks. Please try again.";
    }
}

// Add a new task
taskForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const task = taskInput.value.trim();

    if (!task) return;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ task })
        });

        if (!response.ok) {
            throw new Error("Failed to add task");
        }

        taskInput.value = "";
        await loadTasks();

    } catch (error) {
        console.error("Error adding task:", error);
        alert("Could not add task. Please try again.");
    }
});

// Load tasks when page opens
loadTasks();
