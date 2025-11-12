const { body, param, validationResult } = require('express-validator');

// Middleware para verificar os resultados da validação
const validate = (req, res, next) => {
    const errors = validationResult(req);
    if (errors.isEmpty()) {
        return next();
    }
    const extractedErrors = [];
    errors.array().map(err => extractedErrors.push({ [err.path]: err.msg }));

    return res.status(422).json({
        errors: extractedErrors,
    });
};

// Validação para criação de tarefa (POST)
const validateCreateTask = [
    body('title')
        .trim()
        .isLength({ min: 3, max: 100 }).withMessage('O título deve ter entre 3 e 100 caracteres.'),
    body('description')
        .trim()
        .isLength({ min: 5 }).withMessage('A descrição deve ter pelo menos 5 caracteres.'),
    validate,
];

// Validação para atualização completa de tarefa (PUT)
const validateUpdateTask = [
    param('id')
        .isInt().withMessage('O ID deve ser um número inteiro.'),
    body('title')
        .trim()
        .isLength({ min: 3, max: 100 }).withMessage('O título deve ter entre 3 e 100 caracteres.'),
    body('description')
        .trim()
        .isLength({ min: 5 }).withMessage('A descrição deve ter pelo menos 5 caracteres.'),
    body('completed')
        .isBoolean().withMessage('O campo "completed" deve ser um booleano.'),
    validate,
];

// Validação para atualização parcial de tarefa (PATCH)
const validatePatchTask = [
    param('id')
        .isInt().withMessage('O ID deve ser um número inteiro.'),
    body('title')
        .optional()
        .trim()
        .isLength({ min: 3, max: 100 }).withMessage('O título deve ter entre 3 e 100 caracteres.'),
    body('description')
        .optional()
        .trim()
        .isLength({ min: 5 }).withMessage('A descrição deve ter pelo menos 5 caracteres.'),
    body('completed')
        .optional()
        .isBoolean().withMessage('O campo "completed" deve ser um booleano.'),
    validate,
];

// Validação para busca/deleção por ID
const validateId = [
    param('id')
        .isInt().withMessage('O ID deve ser um número inteiro.'),
    validate,
];

module.exports = {
    validateCreateTask,
    validateUpdateTask,
    validatePatchTask,
    validateId,
};
