import sys
from pathlib import Path
from typing import Any

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel


BACKEND_DIR = Path(__file__).resolve().parent
ROOT_DIR = BACKEND_DIR.parent
sys.path.insert(0, str(BACKEND_DIR))

from src.document_loader import SUPPORTED_EXTENSIONS, load_document
from src.embeddings import get_embeddings
from src.llm import get_llm
from src.rag_pipeline import create_rag_chain_from_documents, format_sources
from src.retriever import get_retriever
from src.text_splitter import split_documents
from src.vector_db import create_vector_store, load_vector_store, save_vector_store


DOCUMENTS_DIR = BACKEND_DIR / "documents"
VECTOR_STORE_DIR = BACKEND_DIR / "vector_store"
DOCUMENTS_DIR.mkdir(parents=True, exist_ok=True)
VECTOR_STORE_DIR.mkdir(parents=True, exist_ok=True)

app = FastAPI(title="IntelliDocs AI API")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    question: str


embeddings = None
vector_store = None


def get_embedding_resource():
    global embeddings
    if embeddings is None:
        embeddings = get_embeddings()
    return embeddings


def get_vector_store_resource():
    global vector_store
    if vector_store is None:
        vector_store = load_vector_store(VECTOR_STORE_DIR, get_embedding_resource())
    return vector_store


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}


@app.post("/documents/upload")
async def upload_documents(files: list[UploadFile] = File(...)) -> dict[str, Any]:
    uploaded = []
    for upload in files:
        suffix = Path(upload.filename or "").suffix.lower()
        if suffix not in SUPPORTED_EXTENSIONS:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported document type: {suffix}",
            )
        destination = DOCUMENTS_DIR / (upload.filename or "document")
        destination.write_bytes(await upload.read())
        uploaded.append(destination.name)
    return {"uploaded": uploaded}


@app.post("/documents/index")
def index_documents() -> dict[str, Any]:
    global vector_store
    paths = [
        path
        for path in DOCUMENTS_DIR.iterdir()
        if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
    ]
    if not paths:
        raise HTTPException(status_code=400, detail="No supported documents found")

    documents = []
    for path in paths:
        documents.extend(load_document(path))
    chunks = split_documents(documents)
    vector_store = create_vector_store(chunks, get_embedding_resource())
    save_vector_store(vector_store, VECTOR_STORE_DIR)
    return {"indexed_documents": len(paths), "chunks": len(chunks)}


@app.post("/chat")
def chat(request: ChatRequest) -> dict[str, Any]:
    question = request.question.strip()
    if not question:
        raise HTTPException(status_code=400, detail="Question cannot be empty")

    store = get_vector_store_resource()
    if store is None:
        raise HTTPException(status_code=400, detail="Build the document index first")

    retriever = get_retriever(store)
    retrieved_documents = retriever.invoke(question)
    chain = create_rag_chain_from_documents(retrieved_documents, get_llm())
    answer = chain.invoke(question)
    return {
        "answer": answer,
        "sources": format_sources(retrieved_documents),
    }
