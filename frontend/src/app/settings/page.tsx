"use client";

import { useEffect, useState } from "react";

import { Sidebar } from "../../components/Sidebar";

const SETTINGS_KEY = "intellidocs-settings";

export default function SettingsPage() {
  const [model, setModel] = useState("openai/gpt-oss-20b");
  const [chunkSize, setChunkSize] = useState(1000);
  const [chunkOverlap, setChunkOverlap] = useState(200);
  const [topK, setTopK] = useState(4);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(SETTINGS_KEY);
    if (stored) {
      const values = JSON.parse(stored);
      setModel(values.model ?? model);
      setChunkSize(values.chunkSize ?? chunkSize);
      setChunkOverlap(values.chunkOverlap ?? chunkOverlap);
      setTopK(values.topK ?? topK);
    }
  }, []);

  function save() {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ model, chunkSize, chunkOverlap, topK }),
    );
    setSaved(true);
  }

  return (
    <main className="app-shell">
      <Sidebar />
      <section className="management-page settings-page">
        <header>
          <h1>Settings</h1>
          <p>Configure retrieval and generation preferences.</p>
        </header>
        <label>LLM model<input value={model} onChange={(event) => setModel(event.target.value)} /></label>
        <label>Chunk size<input type="number" value={chunkSize} onChange={(event) => setChunkSize(Number(event.target.value))} /></label>
        <label>Chunk overlap<input type="number" value={chunkOverlap} onChange={(event) => setChunkOverlap(Number(event.target.value))} /></label>
        <label>Top K<input type="number" value={topK} onChange={(event) => setTopK(Number(event.target.value))} /></label>
        <button className="save-settings" type="button" onClick={save}>Save settings</button>
        {saved && <p className="page-status">Settings saved locally</p>}
      </section>
    </main>
  );
}
