from pathlib import Path
import streamlit as st
from src.document_loader import SUPPORTED_EXTENSIONS, load_document
from src.embeddings import get_embeddings
from src.llm import get_llm
from src.rag_pipeline import create_rag_chain_from_documents, format_sources
from src.retriever import get_retriever
from src.text_splitter import split_documents
from src.vector_db import (
    create_vector_store,
    load_vector_store,
    save_vector_store,
)

ROOT = Path(__file__).resolve().parent
DOCUMENTS_DIR = ROOT / "documents"
VECTOR_STORE_DIR = ROOT / "vector_store"

st.set_page_config(page_title="IntelliDocs AI", page_icon="📚", layout="wide")
st.title("📚 IntelliDocs AI")

DOCUMENTS_DIR.mkdir(exist_ok=True)
VECTOR_STORE_DIR.mkdir(exist_ok=True)


@st.cache_resource
def embeddings():
    return get_embeddings()


def build_index(paths):
    documents = []
    for path in paths:
        documents.extend(load_document(path))
    chunks = split_documents(documents)
    store = create_vector_store(chunks, embeddings())
    save_vector_store(store, VECTOR_STORE_DIR)
    return store


uploaded_files = st.sidebar.file_uploader(
    "Upload documents",
    type=["pdf", "docx", "txt"],
    accept_multiple_files=True,
)

if uploaded_files:
    upload_paths = []
    for uploaded_file in uploaded_files:
        path = DOCUMENTS_DIR / uploaded_file.name
        path.write_bytes(uploaded_file.getbuffer())
        upload_paths.append(path)
    if st.sidebar.button("Build / update index", type="primary"):
        with st.spinner("Building vector index..."):
            try:
                build_index(upload_paths)
                st.success("Index built successfully.")
            except Exception as exc:
                st.error(f"Could not build index: {exc}")

folder_documents = [
    path for path in DOCUMENTS_DIR.iterdir()
    if path.is_file() and path.suffix.lower() in SUPPORTED_EXTENSIONS
]

store = load_vector_store(VECTOR_STORE_DIR, embeddings())
if store is None and folder_documents:
    if st.sidebar.button("Index documents folder"):
        with st.spinner("Building vector index..."):
            store = build_index(folder_documents)
            st.success("Index built successfully.")

question = st.chat_input("Ask a question about your documents")
if question:
    if store is None:
        st.warning("Upload documents and build the index first.")
    else:
        try:
            retriever = get_retriever(store)
            with st.spinner("Thinking..."):
                retrieved_documents = retriever.invoke(question)
                chain = create_rag_chain_from_documents(retrieved_documents, get_llm())
                answer = chain.invoke(question)
            st.markdown(answer)
            sources = format_sources(retrieved_documents)
            if sources:
                st.subheader("Sources")
                for source in sources:
                    st.caption(source)
        except Exception as exc:
            st.error(f"Could not answer: {exc}")
