import os

from dotenv import load_dotenv


def get_llm():
    load_dotenv()
    api_key = os.getenv("GROQ_API_KEY")
    if not api_key or api_key.startswith("your_"):
        raise ValueError("Set GROQ_API_KEY in .env")

    from langchain_groq import ChatGroq

    return ChatGroq(
        groq_api_key=api_key,
        model=os.getenv("GROQ_MODEL", "openai/gpt-oss-20b"),
        temperature=0,
    )
