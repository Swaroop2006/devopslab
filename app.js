
const express = require("express");
const path = require("node:path");

const app = express();

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// Initial tasks
let tasks = [
    { id: 1, task: "Learn DevOps", completed: false },
    { id: 2, task: "Learn Docker", completed: false }
];

// GET all tasks
app.get("/tasks", (req, res) => {
    res.json(tasks);
});

// POST a new task
app.post("/tasks", (req, res) => {
    const { task } = req.body;

    if (!task || !task.trim()) {
        return res.status(400).json({
            message: "Task is required"
        });
    }

    const newTask = {
        id: tasks.length > 0
            ? Math.max(...tasks.map(t => t.id)) + 1
            : 1,
        task: task.trim(),
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// PATCH: Update task completion status
app.patch("/tasks/:id", (req, res) => {
    const taskId = Number(req.params.id);
    const { completed } = req.body;

    // Validate completed value
    if (typeof completed !== "boolean") {
        return res.status(400).json({
            message: "Completed must be true or false"
        });
    }

    // Find task
    const task = tasks.find(t => t.id === taskId);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    // Update task status
    task.completed = completed;

    res.status(200).json(task);
});

// Export app
module.exports = app;
