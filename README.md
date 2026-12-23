<div align="center">

# IntelliDocs AI
### Retrieval-Augmented Generation (RAG) Document Query System

**Turn your documents into an interactive, searchable knowledge base.**

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-1C3C3C?style=for-the-badge&logo=langchain&logoColor=white)
![Groq](https://img.shields.io/badge/Groq-LLM-F55036?style=for-the-badge)
![FAISS](https://img.shields.io/badge/FAISS-Vector%20Search-2563EB?style=for-the-badge)

</div>

## Overview

**IntelliDocs AI** is a full-stack document question-answering system built using Retrieval-Augmented Generation (RAG). It allows users to upload documents, ask questions in natural language, and obtain context-aware answers based on relevant document content.

Instead of relying solely on a language model's existing knowledge, the system retrieves relevant document chunks and provides them to an LLM as context for response generation. This approach helps improve answer relevance and reduce unsupported responses.

## Application Preview

<div align="center">
  <img
    src="screenshots/dashboard.webp"
    alt="IntelliDocs AI Dashboard"
    width="100%"
  />
  <p><i>IntelliDocs AI — Document Query Interface</i></p>
</div>

## Key Features

- **Document ingestion:** Extract text from PDF, DOCX and TXT files.
- **Intelligent chunking:** Split extracted text into smaller, overlapping segments for efficient retrieval.
- **Semantic search:** Generate embeddings using Sentence Transformers and retrieve relevant chunks with FAISS.
- **Context-aware answers:** Generate responses with the Groq-hosted LLM using retrieved document information.
- **Source references:** Display supporting document information alongside answers.
- **Web interface:** Interact with documents through a Next.js chat interface.
- **REST API:** Connect the frontend and RAG processing services through FastAPI.

## System Architecture

```mermaid
flowchart TD
    A[Next.js Web Interface] --> B[FastAPI REST API]
    B --> C[Document Loader]
    C --> D[Text Chunking]
    D --> E[Sentence Transformer Embeddings]
    E --> F[(FAISS Vector Store)]
    B --> G[User Question]
    G --> H[Query Embedding]
    H --> I[Similarity Search]
    F --> I
    I --> J[Retrieved Context]
    J --> K[Groq LLM]
    G --> K
    K --> L[Answer and Sources]
    L --> A
```

### How RAG Works

1. **Ingest:** Upload a document and extract its readable text.
2. **Chunk:** Divide text into overlapping segments.
3. **Embed:** Convert each chunk into a numerical vector.
4. **Index:** Store vectors in FAISS for similarity search.
5. **Retrieve:** Embed the user's question and find the most relevant chunks.
6. **Generate:** Send the question and retrieved context to the LLM.
7. **Respond:** Return the generated answer and supporting sources to the interface.

## Technology Stack

| Layer | Technology |
| :--- | :--- |
| Frontend | Next.js, React, TypeScript |
| Backend | Python, FastAPI, Uvicorn |
| RAG Framework | LangChain |
| LLM Provider | Groq |
| Embeddings | Sentence Transformers (Hugging Face) |
| Vector Search | FAISS |
| Document Processing | PyPDF, python-docx |
| API Communication | REST, HTTP, JSON |
| Version Control | Git, GitHub |

## Getting Started

### Prerequisites

- Python installed (use a version compatible with `requirements.txt`)
- Node.js and npm installed (use a version compatible with the Next.js project)
- Git installed
- A Groq API key from [Groq Console](https://console.groq.com/keys)

### 1. Clone the Repository

```bash
git clone https://github.com/Saranggits/RAG-Document-Query-System.git
cd RAG-Document-Query-System
```

### 2. Set Up the Python Environment

```bash
python -m venv venv
```

Activate the environment on Windows (PowerShell):

```powershell
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

On macOS or Linux:

```bash
source venv/bin/activate
pip install -r requirements.txt
```

If `requirements.txt` is inside the `backend` directory in your checkout, use `pip install -r backend/requirements.txt` instead.

### 3. Configure Environment Variables

Create a `.env` file based on the project's `.env.example`, if available. Place it where the backend loads its environment configuration.

```env
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=llama-3.3-70b-versatile
EMBEDDING_MODEL=sentence-transformers/all-MiniLM-L6-v2
CHUNK_SIZE=1000
CHUNK_OVERLAP=200
TOP_K=4
```

The model ID is an example; use a Groq model supported by your account. Keep the real API key private and never commit the `.env` file.

### 4. Start the Backend

From the project root, with the virtual environment activated:

```bash
cd backend
uvicorn main:app --reload
```

If your FastAPI entry point is `backend/app/main.py`, run `uvicorn app.main:app --reload` from the backend directory instead.

- Backend: http://localhost:8000
- Interactive API documentation: http://localhost:8000/docs

### 5. Start the Frontend

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

Configure `frontend/.env.local` if required by your API client:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

## Usage

1. Open the web interface.
2. Upload a supported document.
3. Wait for text extraction, embedding generation and indexing.
4. Ask a question related to the uploaded content.
5. Review the generated answer and available source references.

Example questions:

- Summarize the main points in this document.
- What are the key findings discussed in the report?
- Explain this concept in simple language.
- What does the document say about the proposed methodology?

## API Documentation

With the backend running, open [Swagger UI](http://localhost:8000/docs) to explore the implemented endpoints, their request schemas and response formats.

## Security & Limitations

- API keys belong on the backend only. Do not expose them through GitHub or client-side environment variables.
- Keep private uploaded files and generated vector-store data out of version control.
- Retrieved text is not a guarantee of factual correctness; review important answers against the original document.
- Image-only or scanned PDFs may require OCR before their contents can be retrieved.
- The Groq API processes the question and retrieved context remotely; avoid uploading confidential content without appropriate authorization.

## Future Enhancements

- OCR support for scanned documents
- Multi-document retrieval and metadata filtering
- Streaming LLM responses
- Persistent chat history
- RAG evaluation and retrieval-quality metrics
- Authentication and document-level access controls
- Docker-based deployment

## Author

**Sarang Sanodiya**  
B.Tech CSE (Artificial Intelligence & Data Science) — AKS University

[GitHub](https://github.com/Saranggits) · [LinkedIn](https://www.linkedin.com/in/sarangsanodiya/) · [Portfolio](https://sarangprofile.netlify.app/)

---

<div align="center">

If you found this project useful, consider giving the repository a ⭐.

**Built to explore practical Generative AI and intelligent information retrieval.**

</div>
