
const test = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");

const app = require("./app");

// Test 1: Check the home route
// Test 1: Check whether the frontend is served
test("GET / should serve the frontend HTML page", async () => {
    const response = await request(app).get("/");

    assert.equal(response.status, 200);
    assert.match(response.headers["content-type"], /text\/html/);
    assert.match(response.text, /DevOpsLab/);
});

// Test 2: Get all tasks
test("GET /tasks should return all tasks", async () => {
    const response = await request(app).get("/tasks");

    assert.equal(response.status, 200);
    assert.equal(response.body.length, 2);
    assert.equal(response.body[0].task, "Learn DevOps");
});

// Test 3: Add a new task
test("POST /tasks should create a new task", async () => {
    const response = await request(app)
        .post("/tasks")
        .send({ task: "Learn CI/CD" });

    assert.equal(response.status, 201);
    assert.equal(response.body.task, "Learn CI/CD");
    assert.equal(response.body.completed, false);
});

// Test 4: Reject an empty task
test("POST /tasks should reject an empty task", async () => {
    const response = await request(app)
        .post("/tasks")
        .send({ task: "" });

    assert.equal(response.status, 400);
    assert.equal(response.body.message, "Task is required");
});

// Test 5: Reject a missing task
test("POST /tasks should reject a missing task", async () => {
    const response = await request(app)
        .post("/tasks")
        .send({});

    assert.equal(response.status, 400);
    assert.equal(response.body.message, "Task is required");
});


// Test 6: Mark a task as completed
test("PATCH /tasks/:id should mark a task as completed", async () => {
    const response = await request(app)
        .patch("/tasks/1")
        .send({ completed: true });

    assert.equal(response.status, 200);
    assert.equal(response.body.id, 1);
    assert.equal(response.body.completed, true);
});

// Test 7: Reject an invalid task ID
test("PATCH /tasks/:id should return 404 for an invalid task", async () => {
    const response = await request(app)
        .patch("/tasks/999")
        .send({ completed: true });

    assert.equal(response.status, 404);
    assert.equal(response.body.message, "Task not found");
});
