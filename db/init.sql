-- Script de inicialização do banco de dados para a API de Tarefas

-- Cria a tabela de tarefas (tasks)
CREATE TABLE IF NOT EXISTS tasks (
    id SERIAL PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    completed BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Insere algumas tarefas de exemplo
INSERT INTO tasks (title, description, completed) VALUES
('Configurar o projeto Node.js', 'Inicializar o npm e instalar Express, pg e dotenv.', TRUE),
('Implementar rotas CRUD', 'Criar as rotas para POST, GET, PUT, PATCH e DELETE.', TRUE),
('Conectar ao PostgreSQL', 'Configurar a conexão com o banco de dados.', FALSE),
('Preparar para o deploy no Render', 'Ajustar configurações e criar o README.', FALSE);
