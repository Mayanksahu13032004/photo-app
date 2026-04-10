export const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Not Found - ${req.originalUrl}`));
};

export const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err); // 👈 ADD THIS

  res.status(res.statusCode || 500).json({
    message: err.message,
    stack: err.stack,
  });
};