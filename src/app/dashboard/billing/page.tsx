"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BillingPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const startCheckout = async () => {
    setLoading(true);
    const res = await fetch("/api/stripe/checkout", { method: "POST" });
    if (res.ok) {
      const data = await res.json();
      window.location.href = data.url;
    } else {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 md:p-6 max-w-2xl mx-auto overflow-y-auto h-full">
      <h1 className="text-xl font-bold mb-2">プランを選ぶ</h1>
      <p className="text-gray-400 text-sm mb-8">あなたの成長をサポートするプランです</p>

      <div className="grid gap-6">
        {/* Free trial */}
        <div className="glass-card p-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">無料トライアル</h2>
              <p className="text-gray-400 text-sm">1ヶ月間お試し</p>
            </div>
            <div className="text-2xl font-bold">¥0</div>
          </div>
          <ul className="space-y-2 text-sm text-gray-300 mb-4">
            <li className="flex items-center gap-2"><span className="text-green-400">✓</span>AIコーチング（1日5回）</li>
            <li className="flex items-center gap-2"><span className="text-green-400">✓</span>星座占い（1日5回）</li>
            <li className="flex items-center gap-2"><span className="text-green-400">✓</span>会話履歴保存</li>
          </ul>
          <div className="text-center text-gray-500 text-sm">現在のプラン</div>
        </div>

        {/* Premium */}
        <div className="glass-card p-6 border-purple-500/50 relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-600 to-blue-600 text-xs px-4 py-1 rounded-bl-xl">
            おすすめ
          </div>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg font-semibold">有料プラン</h2>
              <p className="text-gray-400 text-sm">制限なしで使い倒す</p>
            </div>
            <div>
              <span className="text-2xl font-bold">¥1,980</span>
              <span className="text-gray-400 text-sm">/月</span>
            </div>
          </div>
          <ul className="space-y-2 text-sm text-gray-300 mb-6">
            <li className="flex items-center gap-2"><span className="text-purple-400">✦</span>AIコーチング（1日20回）</li>
            <li className="flex items-center gap-2"><span className="text-purple-400">✦</span>星座占い（1日20回）</li>
            <li className="flex items-center gap-2"><span className="text-purple-400">✦</span>無制限の会話履歴</li>
            <li className="flex items-center gap-2"><span className="text-purple-400">✦</span>優先サポート</li>
          </ul>

          <button
            onClick={startCheckout}
            disabled={loading}
            className="btn-primary w-full py-3 text-base"
          >
            {loading ? "処理中..." : "今すぐ登録する"}
          </button>
          <p className="text-center text-gray-500 text-xs mt-3">
            いつでも解約できます・クレジットカード決済
          </p>
        </div>
      </div>

      <button
        onClick={() => router.back()}
        className="mt-6 text-gray-400 hover:text-white transition-colors text-sm"
      >
        ← 戻る
      </button>
    </div>
  );
}
