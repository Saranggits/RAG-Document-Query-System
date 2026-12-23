"use client";

import { ChangeEvent, useEffect, useState } from "react";

import { Sidebar } from "../../components/Sidebar";
import { indexDocuments, uploadDocuments } from "../../services/api";

const DOCUMENT_NAMES_KEY = "intellidocs-document-names";

export default function DocumentsPage() {
  const [names, setNames] = useState<string[]>([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem(DOCUMENT_NAMES_KEY);
    if (saved) setNames(JSON.parse(saved) as string[]);
  }, []);

  async function handleUpload(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;
    setStatus("Uploading...");
    try {
      const result = await uploadDocuments(files);
      const nextNames = Array.from(new Set([...names, ...result.uploaded]));
      setNames(nextNames);
      localStorage.setItem(DOCUMENT_NAMES_KEY, JSON.stringify(nextNames));
      setStatus("Indexing...");
      await indexDocuments();
      setStatus("Documents indexed");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Upload failed");
    }
  }

  function removeDocument(name: string) {
    const nextNames = names.filter((item) => item !== name);
    setNames(nextNames);
    localStorage.setItem(DOCUMENT_NAMES_KEY, JSON.stringify(nextNames));
  }

  return (
    <main className="app-shell">
      <Sidebar />
      <section className="management-page">
        <header>
          <h1>Documents</h1>
          <p>Manage files used for retrieval.</p>
        </header>
        <label className="document-upload">
          <input type="file" accept=".pdf,.txt,.docx" multiple onChange={handleUpload} />
          Upload documents
        </label>
        {status && <p className="page-status">{status}</p>}
        <div className="document-table">
          <div className="document-row document-heading">
            <span>Name</span><span>Status</span><span>Action</span>
          </div>
          {names.length === 0 ? (
            <p className="empty-table">No uploaded documents</p>
          ) : (
            names.map((name) => (
              <div className="document-row" key={name}>
                <span>{name}</span>
                <span className="indexed">Indexed</span>
                <button type="button" onClick={() => removeDocument(name)}>Delete</button>
              </div>
            ))
          )}
        </div>
      </section>
    </main>
  );
}
