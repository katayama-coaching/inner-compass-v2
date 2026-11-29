"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import MarkdownText from "@/components/MarkdownText";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const TOPIC_CARDS = [
  {
    id: "work",
    icon: "💼",
    label: "仕事のモヤモヤを整理したい",
    iconBg: "bg-blue-500/25",
    prompt: "仕事のことでモヤモヤしていることがあります。少し話を聞いてもらえますか？",
  },
  {
    id: "goal",
    icon: "🎯",
    label: "目標が立まらない",
    iconBg: "bg-red-500/25",
    prompt: "やりたいことはあるんですが、目標がうまく決められていません。一緒に考えてもらえますか？",
  },
  {
    id: "relations",
    icon: "👥",
    label: "人間関係で悩んでいる",
    iconBg: "bg-green-500/25",
    prompt: "人間関係について悩んでいます。聞いてもらえますか？",
  },
  {
    id: "career",
    icon: "🧭",
    label: "キャリアの転換期にある",
    iconBg: "bg-orange-500/25",
    prompt: "キャリアや将来のことで考えていることがあります。整理を手伝ってもらえますか？",
  },
  {
    id: "strength",
    icon: "⭐",
    label: "自分の強みがわからない",
    iconBg: "bg-yellow-500/25",
    prompt: "自分の強みや得意なことがよくわかりません。一緒に探してもらえますか？",
  },
  {
    id: "motivation",
    icon: "⚡",
    label: "やる気が出ない・燃え尽きた",
    iconBg: "bg-purple-500/25",
    prompt: "なんとなくやる気が出ない、燃え尽き感があります。話を聞いてもらえますか？",
  },
];

export default function CoachingPage() {
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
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

  const createConversation = async (title: string) => {
    const res = await fetch("/api/conversations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "coaching", title }),
    });
    if (res.ok) {
      const data = await res.json();
      return data.id;
    }
    return null;
  };

  const sendMessage = async (messageText?: string) => {
    const textToSend = (messageText ?? input).trim();
    if (!textToSend || loading) return;

    if (!messageText) setInput("");
    setError(null);
    setStarted(true);

    const userMsg: Message = { role: "user", content: textToSend };
    const newMessages: Message[] = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    let convId = conversationId;
    if (!convId) {
      convId = await createConversation(textToSend.slice(0, 30));
      setConversationId(convId);
    }

    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: newMessages, conversationId: convId }),
    });

    setLoading(false);

    if (res.status === 429) {
      const data = await res.json();
      setError(data.error);
      if (data.upgrade) setTimeout(() => router.push("/dashboard/billing"), 3000);
      return;
    }

    if (res.ok) {
      const data = await res.json();
      setMessages([...newMessages, { role: "assistant", content: data.message }]);
      setRemaining(data.remaining);
    }
  };

  const resetChat = () => {
    setStarted(false);
    setMessages([]);
    setConversationId(null);
    setInput("");
    setError(null);
  };

  /* ───── 初期画面：テーマ選択 ───── */
  if (!started) {
    return (
      <div className="flex flex-col h-full overflow-y-auto">
        <div className="max-w-xl mx-auto w-full p-5 md:p-8 pb-12">

          {/* Badge */}
          <div className="flex items-center gap-2 mb-6">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-green-300 uppercase">
              AI Coaching Session
            </span>
          </div>

          {/* Headline */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-white leading-tight mb-2">
              あなたの内側に、<br />
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                答えはある。
              </span>
            </h1>
            <p className="text-gray-400 text-sm leading-relaxed">
              目標がある方も、なんとなくモヤモヤしている方も、どちらも大丈夫です。<br />
              話しながら、一緒に整理していきましょう。
            </p>
          </div>

          {/* AI greeting */}
          <div
            style={{
              background: "rgba(139, 92, 246, 0.08)",
              border: "1px solid rgba(139, 92, 246, 0.25)",
              borderRadius: "12px",
              padding: "16px 18px",
              marginBottom: "28px",
            }}
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-purple-600/50 flex items-center justify-center flex-shrink-0 text-lg">
                🧭
              </div>
              <p className="text-gray-200 text-sm leading-relaxed pt-1">
                今日はどんなことについて話しましょうか？<br />
                テーマを選ぶか、自由に書いてスタートできます。
              </p>
            </div>
          </div>

          {/* Topic cards */}
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-widest mb-3">
            今日のテーマを選ぶ
          </p>
          <div className="grid grid-cols-2 gap-2.5 mb-7">
            {TOPIC_CARDS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => sendMessage(topic.prompt)}
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "10px",
                  padding: "12px 14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  textAlign: "left",
                  transition: "all 0.18s ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.09)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(139,92,246,0.5)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(255,255,255,0.05)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)";
                  (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                }}
              >
                <div
                  className={`${topic.iconBg} flex-shrink-0`}
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "18px",
                  }}
                >
                  {topic.icon}
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    fontWeight: 500,
                    color: "#e2e8f0",
                    lineHeight: "1.35",
                  }}
                >
                  {topic.label}
                </span>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
            <span style={{ fontSize: "14px", color: "#c4b5fd", letterSpacing: "0.03em", fontWeight: 600 }}>
              または自由に書く
            </span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Free input */}
          <div
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
              padding: "14px",
            }}
          >
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="今の気持ちや悩みを自由に書いてください..."
              rows={3}
              style={{
                width: "100%",
                background: "transparent",
                border: "none",
                outline: "none",
                resize: "none",
                color: "#f1f5f9",
                fontSize: "14px",
                lineHeight: "1.6",
                fontFamily: "inherit",
              }}
            />
            <div className="flex justify-end mt-2">
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                className="btn-primary px-5 py-2 text-sm"
              >
                話し始める →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ───── チャット画面 ───── */
  return (
    <div className="flex flex-col h-full p-4 md:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={resetChat}
          className="text-purple-300/50 hover:text-purple-200 transition-colors text-sm flex items-center gap-1"
        >
          ← テーマを変える
        </button>
        {remaining !== null && (
          <span className="text-sm text-gray-300 bg-white/10 px-3 py-1 rounded-full">
            残り {remaining} 回
          </span>
        )}
      </div>

      {error && (
        <div className="glass-card p-4 mb-4 border-yellow-500/40 text-yellow-200 text-base">
          {error}
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto space-y-5 mb-4 pr-1">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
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
      <div className="glass-card p-4 flex flex-col gap-3 flex-shrink-0">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="続けて話してください..."
          rows={10}
          style={{ height: "240px", minHeight: "240px" }}
          className="w-full bg-transparent resize-none outline-none text-gray-100 placeholder-gray-500 text-base leading-relaxed"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-purple-300/40">Enterで改行 · ボタンで送信</span>
          <button
            onClick={() => sendMessage()}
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
