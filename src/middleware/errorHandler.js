export function errorHandler(err, req, res, next) {
  const status = err.status || 500;

  const response = {
    success: false,
    message: err.message || "Internal Server Error",
    code: err.code || null,
    timestamped: new Date().toISOString(),
  };

  if (process.env.NODE_ENV !== "production") {
    response.stack = err.stack;

    response.originalUrl = req.originalUrl;
    response.method = req.method;
  }

  res.status(status).json(response);
}
