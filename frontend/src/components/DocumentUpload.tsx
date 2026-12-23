"use client";

import { ChangeEvent, useState } from "react";
import { Upload } from "lucide-react";

import { indexDocuments, uploadDocuments } from "../services/api";

export function DocumentUpload({
  onStatus,
}: {
  onStatus: (message: string) => void;
}) {
  const [busy, setBusy] = useState(false);

  async function handleChange(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    setBusy(true);
    onStatus("Uploading...");
    try {
      await uploadDocuments(files);
      onStatus("Building index...");
      const result = await indexDocuments();
      onStatus(`${result.indexed_documents} document(s) indexed (${result.chunks} chunks)`);
    } catch (error) {
      onStatus(error instanceof Error ? error.message : "Upload failed");
    } finally {
      setBusy(false);
      event.target.value = "";
    }
  }

  return (
    <label className={`upload-button ${busy ? "disabled" : ""}`}>
      <Upload size={18} />
      <span>{busy ? "Processing..." : "Upload documents"}</span>
      <input type="file" accept=".pdf,.txt,.docx" multiple disabled={busy} onChange={handleChange} />
    </label>
  );
}
