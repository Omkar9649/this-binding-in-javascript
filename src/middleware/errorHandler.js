import AppError from "../utils/appError.js";

export default function globalErrorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500;
  const status =
    err.status || (String(statusCode).startsWith("4") ? "fail" : "error");

  if (!(err instanceof AppError) && !err.isOperational) {
    console.error("ERROR", err);
  }

  res.status(statusCode).json({
    status,
    code: statusCode,
    message: err.message || "Something went wrong",
  });
}
