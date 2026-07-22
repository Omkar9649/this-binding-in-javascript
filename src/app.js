import express from "express";
import helmet from "helmet";
import cors from "cors";
import AppError from "./utils/appError.js";
import globalErrorHandler from "./middleware/errorHandler.js";
import apiRouter from "./routes/index.js";

const app = express();

app.use(cors({ origin: "*" }));
app.options("*", cors());
app.use(helmet());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));

app.use("/api", apiRouter);

app.use((req, _res, next) => {
  next(new AppError(`Not found: ${req.method} ${req.path}`, 404));
});

app.use(globalErrorHandler);

export default app;
