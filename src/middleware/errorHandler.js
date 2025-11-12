const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    // Erros de sintaxe do JSON
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ error: 'JSON inválido na requisição.' });
    }

    // Erros de validação (se usarmos um validador como Joi ou express-validator)
    // Por enquanto, vamos manter o tratamento genérico para erros 500
    
    const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    res.status(statusCode).json({
        error: err.message || 'Erro interno do servidor.',
        stack: process.env.NODE_ENV === 'production' ? '🥞' : err.stack,
    });
};

module.exports = errorHandler;
