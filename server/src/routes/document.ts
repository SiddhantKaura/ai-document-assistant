import { Router } from "express";
import { createDocument } from "../controllers/document-controller.js";

const router = Router();

router.post("/upload", createDocument);

export default router;
