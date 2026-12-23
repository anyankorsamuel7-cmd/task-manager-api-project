const express = require("express");

const router = express.Router();

// Import task storage functions
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
} = require("../data/taskStore");


/*
  Helper function to validate task information.
*/
const isValidStatus = (status) => {
  return ["pending", "completed"].includes(status);
};


/*
  ROUTE 1: GET ALL TASKS

  Method: GET
  Endpoint: /api/tasks
*/
router.get("/", (req, res) => {
  const tasks = getAllTasks();

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});


/*
  ROUTE 2: GET A SINGLE TASK

  Method: GET
  Endpoint: /api/tasks/:id
*/
router.get("/:id", (req, res) => {

  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }

  const task = getTaskById(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    data: task
  });
});


/*
  ROUTE 3: CREATE A TASK

  Method: POST
  Endpoint: /api/tasks
*/
router.post("/", (req, res) => {

  const { title, description, status } = req.body;

  // Validate title
  if (
    typeof title !== "string" ||
    !title.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid title is required"
    });
  }

  // Validate description
  if (
    typeof description !== "string" ||
    !description.trim()
  ) {
    return res.status(400).json({
      success: false,
      message: "A valid description is required"
    });
  }

  // Validate status if provided
  if (
    status !== undefined &&
    !isValidStatus(status)
  ) {
    return res.status(400).json({
      success: false,
      message: "Status must be pending or completed"
    });
  }

  const newTask = createTask(
    title.trim(),
    description.trim(),
    status || "pending"
  );

  res.status(201).json({
    success: true,
    message: "Task created successfully",
    data: newTask
  });
});


/*
  ROUTE 4: UPDATE A TASK

  Method: PUT
  Endpoint: /api/tasks/:id
*/
router.put("/:id", (req, res) => {

  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }

  const { title, description, status } = req.body;

  // Check whether all required fields are provided
  if (
    typeof title !== "string" ||
    !title.trim() ||
    typeof description !== "string" ||
    !description.trim() ||
    !isValidStatus(status)
  ) {
    return res.status(400).json({
      success: false,
      message: "Provide a valid title, description and status"
    });
  }

  const updatedTask = updateTask(
    id,
    title.trim(),
    description.trim(),
    status
  );

  if (!updatedTask) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: updatedTask
  });
});


/*
  ROUTE 5: DELETE A TASK

  Method: DELETE
  Endpoint: /api/tasks/:id
*/
router.delete("/:id", (req, res) => {

  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID"
    });
  }

  const deletedTask = deleteTask(id);

  if (!deletedTask) {
    return res.status(404).json({
      success: false,
      message: "Task not found"
    });
  }

  res.status(200).json({
    success: true,
    message: "Task deleted successfully",
    data: deletedTask
  });
});

module.exports = router;