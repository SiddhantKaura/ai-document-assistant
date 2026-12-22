import mongoose from "mongoose";

/**
 *
 * name
 * filePath
 * mimeType
 * size
 * status
 */
const documentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    filePath: { type: String, required: true, unique: true },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    status: { type: String },
    // Deduplicate the same file content.
    fileHash: { type: Buffer, required: true, unique: true },
  },
  { timestamps: true },
);

export type Document = mongoose.InferSchemaType<typeof documentSchema>;
export type CreateDocument = Omit<Document, "createdAt" | "updatedAt">;

export default mongoose.model("document", documentSchema);
