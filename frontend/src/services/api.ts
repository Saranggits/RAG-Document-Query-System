import axios from "axios";

import type { ChatResponse } from "../types";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000",
});

export async function uploadDocuments(files: File[]) {
  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));
  const response = await api.post<{ uploaded: string[] }>("/documents/upload", formData);
  return response.data;
}

export async function indexDocuments() {
  const response = await api.post<{ indexed_documents: number; chunks: number }>(
    "/documents/index",
  );
  return response.data;
}

export async function sendQuestion(question: string) {
  const response = await api.post<ChatResponse>("/chat", { question });
  return response.data;
}
