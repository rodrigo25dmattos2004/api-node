const { Pool } = require('pg');
const dotenv = require('dotenv');

// Carregar variáveis de ambiente do arquivo .env.local
dotenv.config({ path: '.env.local' });

let pool;

// Se DATABASE_URL estiver definida (ambiente de produção/Render), usa ela.
if (process.env.DATABASE_URL) {
    pool = new Pool({
        connectionString: process.env.DATABASE_URL,
        ssl: {
            rejectUnauthorized: false // Necessário para alguns provedores como o Render
        }
    });
} else {
    // Caso contrário, usa as variáveis de ambiente locais
    pool = new Pool({
        user: process.env.DB_USER || 'postgres',
        host: process.env.DB_HOST || 'localhost',
        database: process.env.DB_DATABASE || 'task_api_db',
        password: process.env.DB_PASSWORD || 'mysecretpassword',
        port: process.env.DB_PORT || 5432,
    });
}

pool.on('connect', () => {
    console.log('Conectado ao banco de dados PostgreSQL!');
});

pool.on('error', (err) => {
    console.error('Erro inesperado no pool do banco de dados', err);
    process.exit(-1);
});

module.exports = {
    query: (text, params) => pool.query(text, params),
    pool,
};
