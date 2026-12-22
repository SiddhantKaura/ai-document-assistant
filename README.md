# AI Document Assistant

A full-stack application for asking questions about PDF documents. The project
is under development: PDF upload and document registration are available, while
AI-powered retrieval and chat are planned.

## Current Features

- Upload PDFs through a multipart API using Multer.
- Filter uploads by file extension and MIME type, with a 5 MiB size limit.
- Store files locally and document metadata in MongoDB.
- Detect duplicate document content using a SHA-256 hash and a unique index.

The file extension and MIME type checks do not verify PDF contents.

## Technology

- **Frontend:** React, TypeScript, Vite
- **Backend:** Node.js, Express, TypeScript, Multer
- **Database:** MongoDB, Mongoose

## Getting Started

### Prerequisites

- Node.js 22.12 or newer and npm
- A local MongoDB instance or MongoDB Atlas connection string

### Backend

From the project root:

```bash
cd server
npm install
```

Create `server/.env`:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/ai-document-assistant
```

Start the server:

```bash
npm run dev
```

The API is available at `http://localhost:3000` by default. Never commit
credentials or `.env` files.

### Frontend

From the project root, in a separate terminal:

```bash
cd client
npm install
npm run dev
```

Vite prints the local frontend URL, typically `http://localhost:5173`. The
upload and chat interfaces are not yet implemented.

## API

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Check API availability |
| `POST` | `/api/documents/upload` | Upload and register a PDF |

Upload a PDF with the form field `document`:

```bash
curl -X POST http://localhost:3000/api/documents/upload \
  -F "document=@/path/to/document.pdf;type=application/pdf"
```

In Postman, select **Body > form-data** and add a `document` field of type
**File**.

| Status | Description |
| --- | --- |
| `201` | Document created; the response includes its `id` |
| `400` | File missing or rejected by the filter |
| `409` | Document with the same content already exists |
| `413` | File reaches the size limit |
| `500` | Processing or storage failed |

Deduplication requires the unique `fileHash` index to exist in MongoDB.
When using an existing collection, verify the index is present; existing
records with missing or duplicate hashes can prevent its creation.

## Development

Run commands from the respective `server` or `client` directory:

| Directory | Command | Purpose |
| --- | --- | --- |
| `server` | `npm run dev` | Start the development server |
| `server` | `npm run typecheck` | Check TypeScript types |
| `server` | `npm run build` | Compile the backend |
| `server` | `npm start` | Run the compiled backend |
| `client` | `npm run dev` | Start the Vite development server |
| `client` | `npm run build` | Build the frontend |
| `client` | `npm run lint` | Lint the frontend |

The backend separates HTTP routes and controllers from services, repositories,
and Mongoose models.

## Roadmap

- Extract and chunk PDF text.
- Process documents asynchronously using Redis and BullMQ.
- Generate embeddings and retrieve relevant chunks using MongoDB Atlas Vector Search.
- Generate answers with source citations and stream them using Server-Sent Events.
- Build the document upload and chat interfaces.

## Future Scope

- Use pre-signed S3 URLs for direct client-to-object-storage uploads.
- Add OCR for scanned PDFs and support additional document formats.
- Combine keyword and vector search, with result re-ranking.
