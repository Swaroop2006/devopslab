# DevOpsLab – Task Management Application

A simple task management application built using Node.js and Express.js, with an automated CI/CD pipeline using Docker, GitHub Actions, Docker Hub, and Render.

## Features

- View all tasks
- Add new tasks
- Mark tasks as completed or incomplete
- Track total and completed tasks
- REST API integration

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express.js
- **Testing:** Node.js Test Runner, Supertest
- **Containerization:** Docker
- **CI/CD:** GitHub Actions
- **Image Registry:** Docker Hub
- **Deployment:** Render

## CI/CD Pipeline

The project follows this automated workflow:

1. Push code to GitHub.
2. GitHub Actions runs application tests.
3. If tests pass, Docker builds the application image.
4. Docker image is pushed to Docker Hub.
5. GitHub Actions triggers Render deployment.
6. Render deploys the updated application.

## Run Locally

Clone the repository:

```bash
git clone https://github.com/Swaroop2006/devopslab.git
```

Navigate to the project:

```bash
cd devopslab
```

Install dependencies:

```bash
npm install
```

Run tests:

```bash
npm test
```

Start the application:

```bash
npm start
```

Open in your browser:

```text
http://localhost:3000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| POST | `/tasks` | Create a new task |
| PATCH | `/tasks/:id` | Update task completion status |

## Live Application

[DevOpsLab – Live Demo](https://devopslab-api-v2.onrender.com)

## Author

**Swaroop Kosaraju**
