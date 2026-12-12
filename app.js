
const express = require("express");

const app = express();

app.use(express.json());

let tasks = [
    { id: 1, task: "Learn DevOps", completed: false },
    { id: 2, task: "Learn Docker", completed: false }
];

// GET home route
app.get("/", (req, res) => {
    res.send("Welcome to DevOpsLab API! CI/CD Pipeline is working!");
});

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

module.exports = app;
