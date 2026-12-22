import path from "path";
import type { Request } from "express";
import type { FileFilterCallback } from "multer";

export const filterNonPDFFiles = (
  req: Request,
  file: Express.Multer.File,
  cb: FileFilterCallback,
) => {
  const isPdfMime = file.mimetype === "application/pdf";
  const isPdfExtension =
    path.extname(file.originalname).toLowerCase() === ".pdf";
  if (isPdfExtension && isPdfMime) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};
