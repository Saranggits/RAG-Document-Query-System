"use client";

import ReactMarkdown from "react-markdown";

import type { ChatMessage } from "../types";
import { SourceCard } from "./SourceCard";

export function ChatWindow({ messages }: { messages: ChatMessage[] }) {
  return (
    <div className="chat-window">
      {messages.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">▤</div>
          <h1>Chat with your documents</h1>
          <p>Upload a document to get started.</p>
        </div>
      ) : (
        messages.map((message) => (
          <article key={message.id} className={`message ${message.role}`}>
            <div className="message-content">
              {message.role === "assistant" ? <ReactMarkdown>{message.content}</ReactMarkdown> : message.content}
            </div>
            {message.sources && message.sources.length > 0 && (
              <div className="sources">
                <strong>Sources</strong>
                <div className="source-list">{message.sources.map((source) => <SourceCard key={source} source={source} />)}</div>
              </div>
            )}
          </article>
        ))
      )}
    </div>
  );
}
