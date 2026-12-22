import { type Request, type Response } from "express";
import crypto from "crypto";
import mongoose from "mongoose";
import documentService from "../services/document-service.js";
import { readFile, unlink } from "node:fs/promises";

export async function createDocument(req: Request, res: Response) {
  if (!req.file?.path) {
    res.status(400).send({ message: "Upload is missing or failed" });
    return;
  }

  const { originalname, path, size, mimetype } = req.file;
  let documentId: string;

  try {
    const fileContent = await readFile(path);
    const fileHash = crypto.createHash("sha256").update(fileContent).digest();
    const fileData = {
      name: originalname,
      filePath: path,
      size,
      mimeType: mimetype,
      status: "uploaded",
      fileHash,
    };
    const document = await documentService.createDocument(fileData);
    documentId = document.id;
  } catch (error) {
    try {
      await unlink(path);
    } catch (cleanupError) {
      console.error("Failed to process upload and remove uploaded file", {
        error,
        cleanupError,
      });
      res.status(500).send({ message: "Something went wrong" });
      return;
    }

    if (
      error instanceof mongoose.mongo.MongoServerError &&
      error.code === 11000 &&
      error.keyPattern?.fileHash === 1
    ) {
      res.status(409).send({
        message: "File already exists. Please use that file to query.",
      });
      return;
    }
    console.error("Failed to process upload", error);
    res.status(500).send({ message: "Something went wrong" });
    return;
  }

  res.status(201).send({ message: "Document Created", id: documentId });
}
