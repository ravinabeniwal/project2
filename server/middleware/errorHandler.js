// Catches requests to routes that don't exist and forwards a 404 into
// the central error handler below, instead of Express's default HTML page.
export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found - ${req.originalUrl}`));
};

// Single place all errors funnel through. Normalizes Mongoose errors
// into readable messages and always responds with clean JSON, so a
// bad request or a DB hiccup never crashes the server or leaks a stack
// trace to a production client.
export const errorHandler = (err, req, res, next) => {
  let statusCode = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message || 'Internal server error';

  if (err.name === 'CastError') {
    statusCode = 400;
    message = 'Invalid resource ID';
  }
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = Object.values(err.errors).map((v) => v.message).join(', ');
  }
  if (err.code === 11000) {
    statusCode = 409;
    message = 'A record with this value already exists';
  }

  console.error(`[${new Date().toISOString()}] ${err.stack || err}`);

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
