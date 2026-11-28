
const express = require('express');
const router = express.Router();

const {
    getTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
} = require('../controllers/taskControllers');

// Create a new task
router.post('/', createTask);

// Get all tasks
router.get('/', getTasks);

// Get a single task
router.get('/:id', getTask);

// Update a task
router.put('/:id', updateTask);

// Delete a task
router.delete('/:id', deleteTask);

module.exports = router;
