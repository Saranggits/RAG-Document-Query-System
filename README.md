# IntelliDocs AI

A local Retrieval-Augmented Generation (RAG) application for asking questions about PDF, DOCX, and text documents.

## Project structure

```text
RAG-Document-System/
├── venv/
├── backend/
│   ├── main.py
│   ├── src/
│   ├── documents/
│   ├── vector_store/
│   └── tests/
├── frontend/
├── requirements.txt
└── .env
```

## Setup

1. Create a virtual environment and install dependencies:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. Copy your Groq API key into `.env`:
   ```text
   GROQ_API_KEY=your_key_here
   ```
3. Run the application:
   ```bash
   streamlit run backend/main.py
   ```

The Streamlit application can also be run as a separate Next.js/FastAPI setup:

```bash
# Terminal 1: FastAPI
venv\Scripts\python.exe -m uvicorn backend.api:app --reload

# Terminal 2: Next.js
cd frontend
npm run dev
```

Open `http://localhost:3000`. The FastAPI service runs at `http://localhost:8000`.

Documents can be placed in `backend/documents/` or uploaded in the UI. The FAISS index is stored in `backend/vector_store/`.
