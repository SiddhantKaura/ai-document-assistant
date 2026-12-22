import { type Request, type Response } from "express";
import documentService from "../services/document-service.js";

export async function createDocument(req: Request, res: Response) {
  try {
    const data = req.body;
    const document = await documentService.createDocument(data);
    res.status(201).send({ message: "Document Created", id: document.id });
  } catch (error) {
    res.status(500).send({ message: "Something went wrong" });
  }
}
