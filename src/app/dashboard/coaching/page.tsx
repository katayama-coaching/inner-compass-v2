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
    label: "仕事のモヤモヤ",
    color: "hover:border-blue-400/50 hover:shadow-blue-500/10",
    prompt: "仕事のことでモヤモヤしていることがあります。少し話を聞いてもらえますか？",
  },
  {
    id: "relations",
    icon: "👥",
    label: "人間関係の悩み",
    color: "hover:border-green-400/50 hover:shadow-green-500/10",
    prompt: "人間関係について悩んでいます。聞いてもらえますか？",
  },
  {
    id: "goal",
    icon: "🎯",
    label: "目標を決めたい",
    color: "hover:border-purple-400/50 hover:shadow-purple-500/10",
    prompt: "やりたいことはあるんですが、目標がうまく決められていません。一緒に考えてもらえますか？",
  },
  {
    id: "career",
    icon: "🧭",
    label: "キャリア・将来",
    color: "hover:border-orange-400/50 hover:shadow-orange-500/10",
    prompt: "キャリアや将来のことで考えていることがあります。整理を手伝ってもらえますか？",
  },
  {
    id: "feelings",
    icon: "💭",
    label: "気持ちを整理したい",
    color: "hover:border-pink-400/50 hover:shadow-pink-500/10",
    prompt: "なんとなくモヤモヤした気持ちがあって、うまく言葉にできていません。話しながら整理できますか？",
  },
  {
    id: "free",
    icon: "✏️",
    label: "自由に話す",
    color: "hover:border-gray-400/50 hover:shadow-gray-500/10",
    prompt: "",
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

  const selectTopic = (topic: (typeof TOPIC_CARDS)[0]) => {
    if (topic.id === "free") {
      setStarted(true);
      return;
    }
    sendMessage(topic.prompt);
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
        <div className="max-w-2xl mx-auto w-full p-4 md:p-6 pb-10">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold">AIコーチング</h1>
            <p className="text-gray-300 mt-1 text-sm">内なる声に耳を傾けましょう</p>
          </div>

          {/* AI greeting card */}
          <div className="glass-card p-5 mb-7">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-600/50 flex items-center justify-center flex-shrink-0 text-xl">
                🧭
              </div>
              <div className="pt-1">
                <p className="text-gray-100 leading-relaxed text-base">
                  こんにちは。今日はどんなことについて話しましょうか？
                </p>
                <p className="text-purple-300/60 text-sm mt-2 leading-relaxed">
                  目標がある方も、なんとなくモヤモヤしている方も、どちらも大丈夫です。
                </p>
              </div>
            </div>
          </div>

          {/* Topic cards */}
          <p className="text-xs font-semibold text-purple-300/60 uppercase tracking-widest mb-3">
            テーマを選んで始める
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-7">
            {TOPIC_CARDS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => selectTopic(topic)}
                className={`glass-card p-4 text-left ${topic.color} hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group`}
              >
                <span className="text-2xl block mb-2.5">{topic.icon}</span>
                <span className="text-sm font-medium text-gray-200 group-hover:text-white leading-snug">
                  {topic.label}
                </span>
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-gray-500 tracking-wider">または自由に書く</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Free input */}
          <div className="glass-card p-4 flex flex-col gap-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="今の気持ちや悩みを自由に書いてください..."
              rows={4}
              className="w-full bg-transparent resize-none outline-none text-gray-100 placeholder-gray-500 text-base leading-relaxed"
            />
            <div className="flex justify-end">
              <button
                onClick={() => sendMessage()}
                disabled={loading || !input.trim()}
                className="btn-primary px-6 py-2.5 text-sm"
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
