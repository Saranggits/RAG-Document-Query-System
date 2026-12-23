"use client";

import { useState } from "react";
import { BookOpen, Plus, Trash2 } from "lucide-react";

import { DocumentUpload } from "./DocumentUpload";
import type { Conversation } from "../types";

interface SidebarProps {
  conversations: Conversation[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNewChat: () => void;
  onDelete: (id: string) => void;
}

export function Sidebar({
  conversations,
  activeId,
  onSelect,
  onNewChat,
  onDelete,
}: SidebarProps) {
  const [status, setStatus] = useState("No documents indexed");

  return (
    <aside className="sidebar">
      <div className="brand">
        <BookOpen size={24} />
        <div><strong>IntelliDocs AI</strong><span>Document intelligence</span></div>
      </div>
      <DocumentUpload onStatus={setStatus} />
      <div className="index-status"><span className="status-dot" />{status}</div>
      <button className="new-chat-button" type="button" onClick={onNewChat}>
        <Plus size={17} />
        New chat
      </button>
      <nav className="history-list" aria-label="Chat history">
        <span className="history-heading">Recent chats</span>
        {conversations.length === 0 ? (
          <p className="history-empty">No saved chats</p>
        ) : (
          [...conversations]
            .sort((a, b) => b.updatedAt - a.updatedAt)
            .map((conversation) => (
              <div
                className={`history-item ${conversation.id === activeId ? "active" : ""}`}
                key={conversation.id}
              >
                <button
                  className="history-open"
                  type="button"
                  onClick={() => onSelect(conversation.id)}
                  title={conversation.title}
                >
                  {conversation.title}
                </button>
                <button
                  className="history-delete"
                  type="button"
                  onClick={() => onDelete(conversation.id)}
                  aria-label={`Delete ${conversation.title}`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
        )}
      </nav>
    </aside>
  );
}
