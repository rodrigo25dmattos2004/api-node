const express = require('express');
const dotenv = require('dotenv');

// Carregar variáveis de ambiente do arquivo .env
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware para parsear JSON no corpo das requisições
app.use(express.json());

// Rota de teste
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API de Tarefas (Tasks) rodando com sucesso!' });
});

// Importar e usar as rotas de tarefas
const taskRoutes = require('./src/routes/taskRoutes');
app.use('/tasks', taskRoutes);

// Middleware de tratamento de erros (DEVE ser o último app.use)
const errorHandler = require('./src/middleware/errorHandler');
app.use(errorHandler);

// Iniciar o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});
