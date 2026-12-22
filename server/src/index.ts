import express from "express";
import "dotenv/config";
import healthRouter from "./routes/health.js";
import documentRouter from "./routes/document.js";
import { connectDB } from "./config/db.js";

const PORT = Number(process.env.PORT ?? 3000);

const app = express();
app.use(express.json());
await connectDB();

app.use("/api", healthRouter);
app.use("/api/documents", documentRouter);

app.listen(PORT, () => {
  console.log("Server is listening at: ", PORT);
});
