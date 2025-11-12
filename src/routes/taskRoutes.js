const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { validateCreateTask, validateUpdateTask, validatePatchTask, validateId } = require('../middleware/taskValidation');

// Rotas CRUD para /tasks
router.post('/', validateCreateTask, taskController.createTask);
router.get('/', taskController.getAllTasks);
router.get('/:id', validateId, taskController.getTaskById);
router.put('/:id', validateUpdateTask, taskController.updateTask);
router.patch('/:id', validatePatchTask, taskController.patchTask);
router.delete('/:id', validateId, taskController.deleteTask);

module.exports = router;
