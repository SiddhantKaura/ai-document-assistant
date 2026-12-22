import type { ErrorRequestHandler } from "express";
import multer from "multer";

export const handleUploadError: ErrorRequestHandler = (error, _req, res, next) => {
  if (error instanceof multer.MulterError && error.code === "LIMIT_FILE_SIZE") {
    res.status(413).json({ message: "File size limit is 5 MB" });
    return;
  }

  next(error);
};
