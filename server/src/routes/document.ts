import { Router } from "express";
import { createDocument } from "../controllers/document-controller.js";
import multer from "multer";
import { filterNonPDFFiles } from "../middlewares/fileFilterMiddleware.js";

const upload = multer({
  dest: "uploads/",
  fileFilter: filterNonPDFFiles,
  // Limiting file size to 5 MB
  limits: { fileSize: 5 * 1024 * 1024 },
});
const router = Router();

router.post("/upload", upload.single("document"), createDocument);

export default router;
