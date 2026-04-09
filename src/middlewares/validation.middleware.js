import Joi from 'joi';

const schemas = {
    createPost: Joi.object({
        title: Joi.string().required(),
        content: Joi.string().required(),
        tags: Joi.array().items(Joi.string()),
    }),

    addComment: Joi.object({
        message: Joi.string().required(),
    }),

    updatePost: Joi.object({
        title: Joi.string(),
        content: Joi.string(),
        tags: Joi.array().items(Joi.string()),
    }).or('title', 'content', 'tags'),

    dateFormat: Joi.object({
        dateFrom: Joi.date().iso().required(),
        dateTo: Joi.date().iso().required().greater(Joi.ref('dateFrom')),
    }),

    createUser: Joi.object({
        login: Joi.string().min(3).max(20).alphanum().required(),
        password: Joi.string().min(4).required(),
        firstName: Joi.string().min(2).max(50).alphanum().required(),
        lastName: Joi.string().min(2).max(50).alphanum().required(),
    }),

    updateUser: Joi.object({
        firstName: Joi.string().min(2).max(50).alphanum(),
        lastName: Joi.string().min(2).max(50).alphanum(),
    }).or('firstName', 'lastName'),

    addRole: Joi.object({
        login: Joi.string().min(3).max(20).required(),
        role: Joi.string()
            .uppercase()
            .valid('USER', 'ADMIN', 'MODERATOR', 'SUPERUSER', 'SUPPORT', 'VIP', 'VERIFIED', 'TRUSTED')
            .required(),
    }),
};

const validate = (schemaName, target = 'body') => (req, res, next) => {
    const schema = schemas[schemaName];

    if (!schema) {
        return next(new Error(`Schema "${schemaName}" not found`));
    }

    const { error, value } = schema.validate(req[target], {
        abortEarly: false,
        stripUnknown: true,
    });

    if (error) {
        return res.status(400).json({
            message: 'Validation error',
            errors: error.details.map(item => item.message),
            code: 400,
            status: 'Bad Request',
            timestamp: new Date().toISOString(),
            path: req.originalUrl,
        });
    }

    req[target] = value;
    return next();
};

export default validate;