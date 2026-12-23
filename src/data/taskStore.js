
/*
  Task Store

  This file stores task information in memory.
  No database is required for this project.
*/

// Array used to store all tasks
let tasks = [];

// Variable used to generate unique IDs
let nextId = 1;

/*
  Get all tasks
  Returns the complete task array.
*/
const getAllTasks = () => {
  return tasks;
};

/*
  Get one task
  Searches for a task using its ID.
*/
const getTaskById = (id) => {
  return tasks.find((task) => task.id === id);
};

/*
  Create a new task
*/
const createTask = (title, description, status = "pending") => {
  const newTask = {
    id: nextId++,
    title,
    description,
    status
  };

  tasks.push(newTask);

  return newTask;
};

/*
  Update an existing task
*/
const updateTask = (id, title, description, status) => {
  const task = getTaskById(id);

  if (!task) {
    return null;
  }

  task.title = title;
  task.description = description;
  task.status = status;

  return task;
};

/*
  Delete a task
*/
const deleteTask = (id) => {
  const taskIndex = tasks.findIndex((task) => task.id === id);

  if (taskIndex === -1) {
    return null;
  }

  const deletedTask = tasks.splice(taskIndex, 1);

  return deletedTask[0];
};

// Export functions for use in other files
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask
};

