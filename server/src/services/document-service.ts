import type { CreateDocument } from "../models/document.model.js";
import DocumentRepository from "../repository/document-repository.js";

class DocumentService {
  documentRepository: DocumentRepository;
  constructor() {
    this.documentRepository = new DocumentRepository();
  }

  async createDocument(data: CreateDocument) {
    try {
      const response = await this.documentRepository.create(data);
      return response;
    } catch (error) {
      console.error("[Service Layer] Failed to create the document");
      throw error;
    }
  }
}

export default new DocumentService();
