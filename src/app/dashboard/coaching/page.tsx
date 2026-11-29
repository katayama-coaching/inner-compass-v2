"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import MarkdownText from "@/components/MarkdownText";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function CoachingPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "こんにちは。今日はどんなことについて話しましょうか？\n\n悩んでいること、目標、今の気持ち、なんでも気軽に話してください。🌟",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const createConversation = async () => {
    const res = await fetch("/api/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "coaching", title: input.slice(0, 30) }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.id;
    }
    return null;
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();
    setInput("");
    setError(null);

    const newMessages: Message[] = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setLoading(true);

    let convId = conversationId;
    if (!convId) {
      convId = await createConversation();
      setConversationId(convId);
    }

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: newMessages,
        conversationId: convId,
      }),
    });

    setLoading(false);

    if (res.status === 429) {
      const data = await res.json();
      setError(data.error);
      if (data.upgrade) {
        setTimeout(() => router.push("/dashboard/billing"), 3000);
      }
      return;
    }

    if (res.ok) {
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.message }]);
      setRemaining(data.remaining);
    }
  };

  return (
    <div className="flex flex-col h-full p-4 md:p-6">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-2xl font-bold">AIコーチング</h1>
          <p className="text-gray-300 mt-1">内なる声に耳を傾けましょう</p>
        </div>
        {remaining !== null && (
          <span className="text-sm text-gray-300 bg-white/10 px-3 py-1 rounded-full">残り {remaining} 回</span>
        )}
      </div>

      {error && (
        <div className="glass-card p-4 mb-4 border-yellow-500/40 text-yellow-200 text-base">
          {error}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-5 mb-4 pr-1">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
          >
            {msg.role === "assistant" && (
              <div className="w-9 h-9 rounded-full bg-purple-600/50 flex items-center justify-center mr-3 mt-1 flex-shrink-0 text-lg">
                🧭
              </div>
            )}
            <div className={msg.role === "user" ? "message-bubble-user" : "message-bubble-assistant"}>
              {msg.role === "assistant" ? (
                <MarkdownText text={msg.content} />
              ) : (
                <span style={{ whiteSpace: "pre-wrap" }}>{msg.content}</span>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="w-9 h-9 rounded-full bg-purple-600/50 flex items-center justify-center mr-3 flex-shrink-0">
              🧭
            </div>
            <div className="message-bubble-assistant">
              <div className="typing-indicator flex gap-1.5">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="glass-card p-4 flex flex-col gap-3">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
          placeholder="今の気持ちや悩みを書いてください..."
          className="flex-1 min-h-[160px] bg-transparent resize-none outline-none text-gray-100 placeholder-gray-500 text-base leading-relaxed"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-purple-300/40">Shift+Enterで改行</span>
          <button
            onClick={sendMessage}
            disabled={loading || !input.trim()}
            className="btn-primary px-6 py-2.5 text-sm"
          >
            送信
          </button>
        </div>
      </div>
    </div>
  );
}
