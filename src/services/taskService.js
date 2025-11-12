const db = require('../config/db');

// Cria uma nova tarefa
const createTask = async (title, description) => {
    const query = 'INSERT INTO tasks (title, description) VALUES ($1, $2) RETURNING *';
    const values = [title, description];
    const { rows } = await db.query(query, values);
    return rows[0];
};

// Retorna todas as tarefas
const getAllTasks = async () => {
    const query = 'SELECT * FROM tasks ORDER BY id ASC';
    const { rows } = await db.query(query);
    return rows;
};

// Retorna uma tarefa por ID
const getTaskById = async (id) => {
    const query = 'SELECT * FROM tasks WHERE id = $1';
    const values = [id];
    const { rows } = await db.query(query, values);
    return rows[0];
};

// Atualiza uma tarefa (PUT - atualização completa)
const updateTask = async (id, title, description, completed) => {
    const query = 'UPDATE tasks SET title = $1, description = $2, completed = $3, updated_at = NOW() WHERE id = $4 RETURNING *';
    const values = [title, description, completed, id];
    const { rows } = await db.query(query, values);
    return rows[0];
};

// Atualiza parcialmente uma tarefa (PATCH - atualização parcial)
const patchTask = async (id, fields) => {
    const setClauses = [];
    const values = [];
    let paramIndex = 1;

    for (const key in fields) {
        if (fields[key] !== undefined) {
            setClauses.push(`${key} = $${paramIndex}`);
            values.push(fields[key]);
            paramIndex++;
        }
    }

    if (setClauses.length === 0) {
        return getTaskById(id); // Nada para atualizar
    }

    setClauses.push(`updated_at = NOW()`);

    values.push(id);
    const query = `UPDATE tasks SET ${setClauses.join(', ')} WHERE id = $${paramIndex} RETURNING *`;

    const { rows } = await db.query(query, values);
    return rows[0];
};

// Deleta uma tarefa
const deleteTask = async (id) => {
    const query = 'DELETE FROM tasks WHERE id = $1 RETURNING *';
    const values = [id];
    const { rows } = await db.query(query, values);
    return rows[0];
};

module.exports = {
    createTask,
    getAllTasks,
    getTaskById,
    updateTask,
    patchTask,
    deleteTask,
};
