"use client";

import { useState, useEffect } from "react";

interface Conversation {
  id: string;
  type: "coaching" | "horoscope";
  title: string;
  updated_at: string;
}

interface Message {
  role: "user" | "assistant";
  content: string;
  created_at: string;
}

interface ConversationDetail extends Conversation {
  messages: Message[];
}

export default function HistoryPage() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selected, setSelected] = useState<ConversationDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/conversations")
      .then((r) => r.json())
      .then((data) => {
        setConversations(Array.isArray(data) ? data : []);
        setLoading(false);
      });
  }, []);

  const openConversation = async (id: string) => {
    const res = await fetch(`/api/conversations/${id}`);
    if (res.ok) {
      const data = await res.json();
      setSelected(data);
    }
  };

  const formatDate = (iso: string) => {
    return new Date(iso).toLocaleDateString("ja-JP", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (selected) {
    return (
      <div className="p-4 md:p-6 max-w-2xl mx-auto overflow-y-auto h-full">
        <button
          onClick={() => setSelected(null)}
          className="text-gray-400 hover:text-white mb-4 flex items-center gap-2 transition-colors"
        >
          ← 履歴一覧に戻る
        </button>

        <div className="glass-card p-4 mb-6">
          <div className="flex items-center gap-2">
            <span>{selected.type === "coaching" ? "💬" : "⭐"}</span>
            <h2 className="font-semibold">{selected.title || "無題の会話"}</h2>
          </div>
          <p className="text-gray-400 text-sm mt-1">{formatDate(selected.updated_at)}</p>
        </div>

        <div className="space-y-3">
          {selected.messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {msg.role === "assistant" && (
                <div className="w-8 h-8 rounded-full bg-purple-600/40 flex items-center justify-center mr-2 mt-1 flex-shrink-0 text-sm">
                  {selected.type === "coaching" ? "🧭" : "⭐"}
                </div>
              )}
              <div
                className={msg.role === "user" ? "message-bubble-user" : "message-bubble-assistant"}
                style={{ whiteSpace: "pre-wrap", fontSize: "0.875rem" }}
              >
                {msg.content}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto overflow-y-auto h-full">
      <h1 className="text-xl font-bold mb-2">会話履歴</h1>
      <p className="text-gray-400 text-sm mb-6">過去の気づきを振り返りましょう</p>

      {loading ? (
        <div className="text-center text-gray-400 py-12">読み込み中...</div>
      ) : conversations.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <div className="text-4xl mb-4">📖</div>
          <p className="text-gray-400">まだ会話履歴がありません</p>
          <p className="text-gray-500 text-sm mt-2">コーチングや星座占いを始めましょう</p>
        </div>
      ) : (
        <div className="space-y-3">
          {conversations.map((conv) => (
            <button
              key={conv.id}
              onClick={() => openConversation(conv.id)}
              className="w-full glass-card p-4 text-left hover:border-purple-500/40 transition-all"
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{conv.type === "coaching" ? "💬" : "⭐"}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{conv.title || "無題の会話"}</p>
                  <p className="text-gray-400 text-sm mt-0.5">
                    {conv.type === "coaching" ? "コーチング" : "星座占い"} · {formatDate(conv.updated_at)}
                  </p>
                </div>
                <span className="text-gray-500">›</span>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
