"use client";

import { useEffect, useState } from "react";

import { ChatInput } from "../components/ChatInput";
import { ChatWindow } from "../components/ChatWindow";
import { Sidebar } from "../components/Sidebar";
import { sendQuestion } from "../services/api";
import type { ChatMessage, Conversation } from "../types";

const STORAGE_KEY = "intellidocs-conversations";

function conversationTitle(messages: ChatMessage[]) {
  const firstUserMessage = messages.find((message) => message.role === "user");
  const title = firstUserMessage?.content.trim() || "New chat";
  return title.length > 42 ? `${title.slice(0, 42)}...` : title;
}

export default function Home() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Conversation[];
        setConversations(parsed);
        setActiveId(parsed[0]?.id ?? null);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations, hydrated]);

  const activeConversation =
    conversations.find((conversation) => conversation.id === activeId) ?? null;
  const messages = activeConversation?.messages ?? [];

  function newChat() {
    setActiveId(null);
  }

  function deleteChat(id: string) {
    setConversations((current) => current.filter((conversation) => conversation.id !== id));
    if (activeId === id) setActiveId(null);
  }

  function ensureConversation() {
    if (activeId) return activeId;
    const id = crypto.randomUUID();
    setActiveId(id);
    setConversations((current) => [
      { id, title: "New chat", messages: [], updatedAt: Date.now() },
      ...current,
    ]);
    return id;
  }

  async function handleSend(question: string) {
    const conversationId = ensureConversation();
    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: question,
    };

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId
          ? {
              ...conversation,
              messages: [...conversation.messages, userMessage],
              title: conversationTitle([...conversation.messages, userMessage]),
              updatedAt: Date.now(),
            }
          : conversation,
      ),
    );
    setBusy(true);
    try {
      const response = await sendQuestion(question);
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.answer,
        sources: response.sources,
      };
      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, assistantMessage],
                updatedAt: Date.now(),
              }
            : conversation,
        ),
      );
    } catch (error) {
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          error instanceof Error
            ? `Unable to answer: ${error.message}`
            : "Unable to answer the question.",
      };
      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, assistantMessage],
                updatedAt: Date.now(),
              }
            : conversation,
        ),
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="app-shell">
      <Sidebar
        conversations={conversations}
        activeId={activeId}
        onSelect={setActiveId}
        onNewChat={newChat}
        onDelete={deleteChat}
      />
      <section className="workspace">
        <ChatWindow messages={messages} />
        {busy && <div className="thinking">Thinking...</div>}
        <ChatInput onSend={handleSend} busy={busy} />
      </section>
    </main>
  );
}
