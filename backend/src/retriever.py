def get_retriever(vector_store, k: int = 4):
    if vector_store is None:
        raise ValueError("Vector store is not initialized")
    return vector_store.as_retriever(search_kwargs={"k": k})
