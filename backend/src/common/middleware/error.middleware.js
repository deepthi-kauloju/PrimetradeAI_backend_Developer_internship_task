function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);

  const statusCode = err.statusCode || 500;
  const payload = {
    success: false,
    message: statusCode === 500 ? "Internal server error" : err.message
  };

  if (err.details) payload.details = err.details;
  if (process.env.NODE_ENV !== "production" && statusCode === 500) payload.error = err.message;

  res.status(statusCode).json(payload);
}

module.exports = { notFound, errorHandler };
