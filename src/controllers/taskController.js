const taskService = require('../services/taskService');

// POST /tasks
const createTask = async (req, res) => {
    try {
        const { title, description } = req.body;
        if (!title || !description) {
            return res.status(400).json({ error: 'Título e descrição são obrigatórios.' });
        }
        const newTask = await taskService.createTask(title, description);
        res.status(201).json(newTask);
    } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

// GET /tasks
const getAllTasks = async (req, res) => {
    try {
        const tasks = await taskService.getAllTasks();
        res.status(200).json(tasks);
    } catch (error) {
        console.error('Erro ao buscar tarefas:', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

// GET /tasks/:id
const getTaskById = async (req, res) => {
    try {
        const { id } = req.params;
        const task = await taskService.getTaskById(id);
        if (!task) {
            return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }
        res.status(200).json(task);
    } catch (error) {
        console.error('Erro ao buscar tarefa por ID:', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

// PUT /tasks/:id
const updateTask = async (req, res) => {
    try {
        const { id } = req.params;
        const { title, description, completed } = req.body;

        if (!title || !description || completed === undefined) {
            return res.status(400).json({ error: 'Título, descrição e status de conclusão são obrigatórios para atualização completa (PUT).' });
        }

        const updatedTask = await taskService.updateTask(id, title, description, completed);
        if (!updatedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }
        res.status(200).json(updatedTask);
    } catch (error) {
        console.error('Erro ao atualizar tarefa (PUT):', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

// PATCH /tasks/:id
const patchTask = async (req, res) => {
    try {
        const { id } = req.params;
        const fieldsToUpdate = req.body;

        if (Object.keys(fieldsToUpdate).length === 0) {
            return res.status(400).json({ error: 'Nenhum campo fornecido para atualização parcial (PATCH).' });
        }

        const updatedTask = await taskService.patchTask(id, fieldsToUpdate);
        if (!updatedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }
        res.status(200).json(updatedTask);
    } catch (error) {
        console.error('Erro ao atualizar tarefa (PATCH):', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

// DELETE /tasks/:id
const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await taskService.deleteTask(id);
        if (!deletedTask) {
            return res.status(404).json({ error: 'Tarefa não encontrada.' });
        }
        res.status(204).send(); // No Content
    } catch (error) {
        console.error('Erro ao deletar tarefa:', error);
        res.status(500).json({ error: 'Erro interno do servidor.' });
    }
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    patchTask,
    deleteTask,
};
