from pathlib import Path

from langchain_community.vectorstores import FAISS


def create_vector_store(documents, embeddings):
    if not documents:
        raise ValueError("Cannot create a vector store without documents")
    return FAISS.from_documents(documents, embeddings)


def save_vector_store(vector_store, directory: str | Path) -> None:
    directory = Path(directory)
    directory.mkdir(parents=True, exist_ok=True)
    vector_store.save_local(str(directory))


def load_vector_store(directory: str | Path, embeddings):
    directory = Path(directory)
    if not (directory / "index.faiss").exists():
        return None
    return FAISS.load_local(
        str(directory),
        embeddings,
        allow_dangerous_deserialization=True,
    )
