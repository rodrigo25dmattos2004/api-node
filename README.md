# API REST de Gerenciamento de Tarefas (Tasks)

Este projeto é uma **API REST completa** desenvolvida com **Node.js** e **Express**, utilizando **PostgreSQL** como banco de dados. O objetivo é demonstrar a aplicação de conceitos de backend, persistência de dados, rotas HTTP e preparação para implantação em nuvem (Render).

## 🚀 Tecnologias Utilizadas

*   **Runtime:** Node.js
*   **Framework:** Express.js
*   **Banco de Dados:** PostgreSQL
*   **Driver:** `pg`
*   **Variáveis de Ambiente:** `dotenv`
*   **Validação:** `express-validator`
*   **Monitoramento (Desenvolvimento):** `nodemon`

## ⚙️ Configuração e Execução Local

### Pré-requisitos

*   Node.js (versão 18+)
*   PostgreSQL (servidor rodando localmente ou acesso a um)

### 1. Instalação das Dependências

\`\`\`bash
npm install
\`\`\`

### 2. Configuração do Banco de Dados

Crie um banco de dados PostgreSQL.

Copie o arquivo de exemplo de variáveis de ambiente:

\`\`\`bash
cp .env.local .env
# O arquivo .env.local está no .gitignore, mas você pode criá-lo manualmente
\`\`\`

Edite o arquivo `.env` (ou `.env.local`) com suas credenciais do PostgreSQL:

\`\`\`
# Configuração do Banco de Dados PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_DATABASE=task_api_db
\`\`\`

### 3. Inicialização do Banco de Dados

Execute o script SQL para criar a tabela \`tasks\`:

\`\`\`sql
-- Exemplo de comando psql (ajuste conforme seu ambiente)
psql -h localhost -U seu_usuario -d task_api_db -f db/init.sql
\`\`\`

### 4. Inicialização da API

Para rodar em modo de desenvolvimento (com reinício automático):

\`\`\`bash
npm run dev
\`\`\`

A API estará disponível em \`http://localhost:3000\`.

## 🌐 Rotas da API (Endpoints)

O recurso principal é \`tasks\`.

| Método HTTP | Rota | Descrição | Corpo da Requisição (Exemplo) |
| :--- | :--- | :--- | :--- |
| \`POST\` | \`/tasks\` | Cria uma nova tarefa. | \`{ "title": "Nova Tarefa", "description": "Detalhes da tarefa." }\` |
| \`GET\` | \`/tasks\` | Lista todas as tarefas. | - |
| \`GET\` | \`/tasks/:id\` | Retorna uma tarefa específica. | - |
| \`PUT\` | \`/tasks/:id\` | Atualiza **completamente** uma tarefa. | \`{ "title": "Título Atualizado", "description": "Nova descrição.", "completed": true }\` |
| \`PATCH\` | \`/tasks/:id\` | Atualiza **parcialmente** uma tarefa. | \`{ "completed": true }\` ou \`{ "title": "Novo Título" }\` |
| \`DELETE\` | \`/tasks/:id\` | Remove uma tarefa. | - |

## ☁️ Deploy na Nuvem (Render)

Este projeto está configurado para ser facilmente implantado no Render.

### 1. Configuração do Repositório

1.  Crie um repositório no GitHub e faça o push deste código.
2.  Crie uma conta no Render e conecte-a ao seu repositório GitHub.

### 2. Configuração do Serviço Web

1.  No Render, crie um novo **Web Service**.
2.  Selecione o repositório onde o código foi enviado.
3.  **Nome:** Escolha um nome para o seu serviço.
4.  **Environment:** Node.
5.  **Build Command:** \`npm install\`.
6.  **Start Command:** \`npm start\` (ou \`node app.js\`).

### 3. Configuração do Banco de Dados PostgreSQL

1.  No Render, crie um novo **PostgreSQL**.
2.  Após a criação, vá em **"Connections"** e copie o valor de **"External Connection String"**.

### 4. Variáveis de Ambiente

1.  No seu **Web Service** (criado no passo 2), vá em **"Environment"**.
2.  Adicione uma variável de ambiente chamada \`DATABASE_URL\` e cole a string de conexão copiada no passo 3.

O Render irá automaticamente usar a variável \`DATABASE_URL\` para conectar a API ao banco de dados.

### 5. Inicialização do Banco de Dados no Render

O Render não executa automaticamente scripts de inicialização. Você precisará se conectar ao banco de dados recém-criado (usando um cliente como DBeaver ou psql com a string de conexão externa) e executar o conteúdo do arquivo \`db/init.sql\` manualmente.

Após o deploy, a API estará acessível no domínio fornecido pelo Render.
\`\`\`
