from langchain_core.documents import Document

from src.text_splitter import split_documents


def test_split_documents_returns_chunks():
    source = Document(page_content="This is a test document. " * 100)

    chunks = split_documents([source], chunk_size=200, chunk_overlap=20)

    assert chunks
    assert all(chunk.page_content for chunk in chunks)


def test_format_documents():
    from src.rag_pipeline import format_documents, format_sources

    documents = [
        Document(page_content="First"),
        Document(page_content="Second"),
    ]

    assert format_documents(documents) == "First\n\nSecond"

    sourced_documents = [
        Document(page_content="PDF text", metadata={"source": "C:/docs/report.pdf", "page": 2}),
        Document(page_content="TXT text", metadata={"source": "C:/docs/notes.txt"}),
    ]
    assert format_sources(sourced_documents) == ["report.pdf - page 3", "notes.txt"]
