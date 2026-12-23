from pathlib import Path

from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.runnables import RunnableLambda, RunnablePassthrough


PROMPT = ChatPromptTemplate.from_template(
    """Answer the question using only the context below. If the context does not contain the answer, say that you don't know.

Context:
{context}

Question: {question}
"""
)


def format_documents(documents) -> str:
    return "\n\n".join(document.page_content for document in documents)


def format_sources(documents) -> list[str]:
    """Return unique, user-friendly source labels for retrieved documents."""
    sources = []
    seen = set()

    for document in documents:
        metadata = document.metadata or {}
        source = Path(str(metadata.get("source", "Unknown document"))).name
        page = metadata.get("page")
        label = source
        if page is not None:
            try:
                label = f"{source} - page {int(page) + 1}"
            except (TypeError, ValueError):
                pass
        if label not in seen:
            seen.add(label)
            sources.append(label)

    return sources


def create_rag_chain(retriever, llm):
    return (
        {
            "context": retriever | format_documents,
            "question": RunnablePassthrough(),
        }
        | PROMPT
        | llm
        | StrOutputParser()
    )


def create_rag_chain_from_documents(documents, llm):
    return (
        {
            "context": RunnableLambda(lambda _: format_documents(documents)),
            "question": RunnablePassthrough(),
        }
        | PROMPT
        | llm
        | StrOutputParser()
    )
