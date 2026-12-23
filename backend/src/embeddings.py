from langchain_community.embeddings import HuggingFaceEmbeddings


def get_embeddings(model_name: str = "sentence-transformers/all-MiniLM-L6-v2"):
    """Create a local sentence-transformer embedding model."""
    return HuggingFaceEmbeddings(
        model_name=model_name,
        model_kwargs={"device": "cpu"},
        encode_kwargs={"normalize_embeddings": True},
    )
