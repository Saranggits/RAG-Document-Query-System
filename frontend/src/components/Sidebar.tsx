"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  BookOpen,
  FolderOpen,
  MessageSquare,
  Plus,
  Settings,
  Trash2,
  UserCircle,
} from "lucide-react";

import type { Conversation } from "../types";

interface SidebarProps {
  conversations?: Conversation[];
  activeId?: string | null;
  onSelect?: (id: string) => void;
  onNewChat?: () => void;
  onDelete?: (id: string) => void;
}

export function Sidebar({
  conversations = [],
  activeId = null,
  onSelect,
  onNewChat,
  onDelete,
}: SidebarProps) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <aside className="sidebar">
      <div className="brand">
        <BookOpen size={26} />
        <strong>IntelliDocs AI</strong>
        <button
          className="profile-button"
          type="button"
          aria-label="Open profile"
          onClick={() => setOpen((current) => !current)}
        >
          <UserCircle size={21} />
        </button>
      </div>
      {open && <div className="profile-menu">Local workspace</div>}
      <button
        className="new-chat-button"
        type="button"
        onClick={onNewChat}
      >
        <Plus size={17} />
        New chat
      </button>
      <nav className="primary-nav" aria-label="Main navigation">
        <Link className={pathname === "/" ? "active" : ""} href="/">
          <MessageSquare size={18} /> Chat
        </Link>
        <Link className={pathname === "/documents" ? "active" : ""} href="/documents">
          <FolderOpen size={18} /> Documents
        </Link>
        <Link className={pathname === "/settings" ? "active" : ""} href="/settings">
          <Settings size={18} /> Settings
        </Link>
      </nav>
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
                  onClick={() => onSelect?.(conversation.id)}
                  title={conversation.title}
                >
                  {conversation.title}
                </button>
                <button
                  className="history-delete"
                  type="button"
                  onClick={() => onDelete?.(conversation.id)}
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
