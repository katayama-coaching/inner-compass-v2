"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SIGNS = [
  { key: "aries", label: "牡羊座", emoji: "♈", dates: "3/21-4/19" },
  { key: "taurus", label: "牡牛座", emoji: "♉", dates: "4/20-5/20" },
  { key: "gemini", label: "双子座", emoji: "♊", dates: "5/21-6/21" },
  { key: "cancer", label: "蟹座", emoji: "♋", dates: "6/22-7/22" },
  { key: "leo", label: "獅子座", emoji: "♌", dates: "7/23-8/22" },
  { key: "virgo", label: "乙女座", emoji: "♍", dates: "8/23-9/22" },
  { key: "libra", label: "天秤座", emoji: "♎", dates: "9/23-10/23" },
  { key: "scorpio", label: "蠍座", emoji: "♏", dates: "10/24-11/22" },
  { key: "sagittarius", label: "射手座", emoji: "♐", dates: "11/23-12/21" },
  { key: "capricorn", label: "山羊座", emoji: "♑", dates: "12/22-1/19" },
  { key: "aquarius", label: "水瓶座", emoji: "♒", dates: "1/20-2/18" },
  { key: "pisces", label: "魚座", emoji: "♓", dates: "2/19-3/20" },
];

export default function HoroscopePage() {
  const [selectedSign, setSelectedSign] = useState<string | null>(null);
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [remaining, setRemaining] = useState<number | null>(null);
  const router = useRouter();

  const getHoroscope = async () => {
    if (!selectedSign || loading) return;

    setLoading(true);
    setResult(null);
    setError(null);

    const res = await fetch("/api/horoscope", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ sign: selectedSign, question }),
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
      setResult(data.content);
      setRemaining(data.remaining);
    }
  };

  const selectedSignData = SIGNS.find((s) => s.key === selectedSign);

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold">星座占い</h1>
          <p className="text-gray-400 text-sm">今日の星からのメッセージ</p>
        </div>
        {remaining !== null && (
          <span className="text-sm text-gray-400">残り {remaining} 回</span>
        )}
      </div>

      {error && (
        <div className="glass-card p-4 mb-4 border-yellow-500/30 text-yellow-300 text-sm">
          {error}
        </div>
      )}

      {/* Sign selection */}
      <div className="glass-card p-4 mb-4">
        <p className="text-sm text-gray-400 mb-3">あなたの星座を選んでください</p>
        <div className="grid grid-cols-4 gap-2">
          {SIGNS.map((sign) => (
            <button
              key={sign.key}
              onClick={() => setSelectedSign(sign.key)}
              className={`p-2 rounded-xl text-center transition-all text-sm ${
                selectedSign === sign.key
                  ? "bg-purple-600/60 border border-purple-400"
                  : "bg-white/5 hover:bg-white/10"
              }`}
            >
              <div className="text-xl">{sign.emoji}</div>
              <div className="text-xs mt-1">{sign.label}</div>
              <div className="text-xs text-gray-500">{sign.dates}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Optional question */}
      <div className="glass-card p-4 mb-4">
        <p className="text-sm text-gray-400 mb-2">特定の質問（任意）</p>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="例：仕事の転機はいつ来る？"
          className="w-full bg-transparent outline-none text-gray-200 placeholder-gray-500 text-sm"
        />
      </div>

      <button
        onClick={getHoroscope}
        disabled={!selectedSign || loading}
        className="btn-primary w-full py-4 text-lg mb-6"
      >
        {loading ? "占い中..." : "占う ✨"}
      </button>

      {/* Result */}
      {result && selectedSignData && (
        <div className="glass-card p-6 border-purple-500/30">
          <div className="text-center mb-4">
            <div className="text-5xl mb-2">{selectedSignData.emoji}</div>
            <h2 className="text-lg font-semibold text-purple-300">{selectedSignData.label}の今日の運勢</h2>
          </div>
          <div className="text-gray-200 leading-relaxed whitespace-pre-wrap">{result}</div>
        </div>
      )}
    </div>
  );
}
