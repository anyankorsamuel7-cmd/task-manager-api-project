require("dotenv").config();

const express = require("express");

// Import task routes
const taskRoutes = require("./routes/tasks");

// Create Express application
const app = express();

// Define server port
const PORT = process.env.PORT || 3000;


/*
  MIDDLEWARE

  Allows Express to receive JSON request bodies.
*/
app.use(express.json());


/*
  HOME ROUTE

  Checks whether the API is running.
*/
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to the Task Manager API",
    endpoints: {
      getAllTasks: "GET /api/tasks",
      getSingleTask: "GET /api/tasks/:id",
      createTask: "POST /api/tasks",
      updateTask: "PUT /api/tasks/:id",
      deleteTask: "DELETE /api/tasks/:id"
    }
  });
});


/*
  REGISTER TASK ROUTES
*/
app.use("/api/tasks", taskRoutes);


/*
  HANDLE UNKNOWN ROUTES
*/
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});


/*
  ERROR-HANDLING MIDDLEWARE
*/
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});


/*
  START SERVER
*/
app.listen(PORT, () => {
  console.log(`Task Manager API running on port ${PORT}`);
});
