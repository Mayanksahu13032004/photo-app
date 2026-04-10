import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import photoRoutes from "./routes/photo.routes.js";
import { notFound, errorHandler } from "./middleware/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/photos", photoRoutes);

// ❗ error middleware LAST
app.use(notFound);
app.use(errorHandler);

export default app;