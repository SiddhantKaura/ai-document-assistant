import DocumentModel, { type Document } from "../models/document.model.js";

class DocumentRepository {
  async create(data: Document) {
    try {
      const response = await DocumentModel.create(data);
      return response;
    } catch (error) {
      console.error("Something went wrong while creating the entry");
      throw error;
    }
  }
}

export default DocumentRepository;
