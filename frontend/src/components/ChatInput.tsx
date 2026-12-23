"use client";

import { FormEvent, useState } from "react";
import { Send } from "lucide-react";

export function ChatInput({ onSend, busy }: { onSend: (message: string) => void; busy: boolean }) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const question = message.trim();
    if (!question || busy) return;
    onSend(question);
    setMessage("");
  }

  return (
    <form className="chat-input" onSubmit={handleSubmit}>
      <input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Ask a question about your documents..." disabled={busy} />
      <button type="submit" disabled={busy || !message.trim()}><Send size={18} /></button>
    </form>
  );
}
