# Task Manager API

## 1. Project Description

The Task Manager API is a beginner-friendly backend
application developed using Node.js and Express.js.

It allows users to create, view, update and delete
tasks using CRUD operations.

The application stores task information in memory
using a JavaScript array. No database is required.

## 2. Technologies Used

- Node.js
- Express.js
- JavaScript
- Postman
- Git and GitHub

## 3. Task Information

Each task contains:

- id: Unique task identification number.
- title: Name of the task.
- description: Details of the task.
- status: pending or completed.

## 4. Installation

Clone the repository:

git clone https://github.com/anyankorsamuel7-cmd/task-manager-api-project.git

Enter the project folder:

cd task-manager-api

Install dependencies:

npm install

postman link: https://documenter.getpostman.com/view/60895791/2sBYPzVqEM 

## 5. Running the Application

Start development server:

npm run dev

The API runs at:

http://localhost:5000

## 6. API Endpoints

| Method | Endpoint       | Description   |
|--------|----------------|---------------|
| GET    | /api/tasks     | Get all tasks |
| GET    | /api/tasks/:id | Get one task  |
| POST   | /api/tasks     | Create a task |
| PUT    | /api/tasks/:id | Update a task |
| DELETE | /api/tasks/:id | Delete a task |

## 7. Testing

All API endpoints are tested using Postman.

Import the provided Postman collection
to test the requests.

## 8. Data Storage

Task information is stored in an in-memory
JavaScript array.

Data is lost when the server restarts.

## 9. Contributors

Anyankor Samuel,
Gabriel Williams,
Lil-ahrzi Drillman,
Fibre mediagroup.

## 10. Project Status

Completed as a beginner backend development
capstone project.
