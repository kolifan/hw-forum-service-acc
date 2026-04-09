const errorHandler = (err, req, res, next) => {
    console.error(err.stack || err);

    const status = err.status || 500;
    const message = err.message || 'Internal Server Error';

    let error = 'Internal Server Error';

    if (status === 400) {
        error = 'Bad Request';
    } else if (status === 404) {
        error = 'Not Found';
    } else if (status === 409) {
        error = 'Conflict';
    }

    return res.status(status).json({
        timestamp: new Date().toISOString(),
        status,
        error,
        message,
        path: req.originalUrl
    });
};

export default errorHandler;