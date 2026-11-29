"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import StarBackground from "@/components/StarBackground";
import Footer from "@/components/Footer";

export default function LandingPage() {
  const { isSignedIn } = useUser();

  return (
    <div className="gradient-bg min-h-screen relative overflow-hidden">
      <StarBackground />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between max-w-5xl mx-auto px-6 py-6">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🧭</span>
          <span className="font-bold text-lg tracking-tight">インナーコンパス</span>
        </div>
        <div className="flex items-center gap-4">
          {isSignedIn ? (
            <Link href="/dashboard">
              <button className="btn-primary px-5 py-2 text-sm">ダッシュボード</button>
            </Link>
          ) : (
            <>
              <Link href="/sign-in" className="text-sm text-gray-400 hover:text-white transition-colors">ログイン</Link>
              <Link href="/sign-up">
                <button className="btn-primary px-5 py-2 text-sm">無料で始める</button>
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-16 pb-24 text-center">
        <div className="inline-flex items-center gap-2 bg-purple-500/10 border border-purple-500/20 rounded-full px-4 py-1.5 text-sm text-purple-300 mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
          AIコーチング × 星座占い
        </div>

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          内なる羅針盤で<br />
          <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            本当の自分
          </span>
          と向き合う
        </h1>

        <p className="text-gray-400 text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          悩みを打ち明け、AIコーチと対話することで、あなた自身の答えを見つけます。
          星座占いもあなたの内なる声を引き出すヒントになります。
        </p>

        {isSignedIn ? (
          <Link href="/dashboard">
            <button className="btn-primary text-base px-10 py-4">
              ダッシュボードへ →
            </button>
          </Link>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link href="/sign-up">
              <button className="btn-primary text-base px-10 py-4">
                無料で始める →
              </button>
            </Link>
            <Link href="/sign-in">
              <button className="glass-card px-10 py-4 text-gray-300 hover:text-white transition-colors text-base">
                ログイン
              </button>
            </Link>
          </div>
        )}

        <p className="text-gray-600 text-sm mt-4">クレジットカード不要・1ヶ月無料</p>
      </div>

      {/* Features */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: "💬",
              title: "AIコーチング",
              desc: "悩みや目標を対話形式で整理。毎日の気持ちに寄り添いながら、あなた自身の答えを引き出します。",
              color: "from-purple-500/20 to-purple-500/5",
              topBar: "from-purple-400 to-purple-600",
              iconBg: "bg-purple-500/20",
              glow: "hover:shadow-purple-500/25",
            },
            {
              icon: "⭐",
              title: "星座占い",
              desc: "今日の運勢とメッセージで、自分を見つめ直すきっかけに。星からのヒントを受け取りましょう。",
              color: "from-blue-500/20 to-blue-500/5",
              topBar: "from-blue-400 to-indigo-500",
              iconBg: "bg-blue-500/20",
              glow: "hover:shadow-blue-500/25",
            },
            {
              icon: "📖",
              title: "会話履歴",
              desc: "過去の気づきを振り返り、成長の軌跡を確認できます。自分の変化を記録し続けましょう。",
              color: "from-indigo-500/20 to-indigo-500/5",
              topBar: "from-indigo-400 to-purple-500",
              iconBg: "bg-indigo-500/20",
              glow: "hover:shadow-indigo-500/25",
            },
          ].map((f) => (
            <div
              key={f.title}
              className={`glass-card bg-gradient-to-br ${f.color} hover:border-purple-500/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl ${f.glow} overflow-hidden text-center`}
            >
              <div className={`h-0.5 bg-gradient-to-r ${f.topBar} w-full`} />
              <div className="p-7">
                {/* 案B: アイコン背景サークル */}
                <div className={`${f.iconBg} w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5`}>
                  <span className="text-4xl">{f.icon}</span>
                </div>
                <h3 className="font-bold text-lg mb-3 text-white">{f.title}</h3>
                <p className="text-purple-200/70 text-sm leading-relaxed">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pricing */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">シンプルな料金プラン</h2>
          <p className="text-gray-400">まずは無料でお試しください</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {/* Free */}
          <div className="glass-card p-8 text-center">
            <p className="text-sm text-purple-200/60 font-medium mb-2">無料トライアル</p>
            <div className="mb-1">
              <span className="text-5xl font-bold text-white">¥0</span>
            </div>
            <p className="text-purple-200/50 text-sm mb-6">1ヶ月間 / 1日5回まで</p>
            <ul className="space-y-2.5 text-sm text-purple-100/80 mb-8 text-left inline-block">
              {["AIコーチング", "星座占い", "会話履歴保存"].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <span className="text-purple-400 text-base">✓</span>{f}
                </li>
              ))}
            </ul>
            <Link href="/sign-up">
              <button className="w-full py-3 text-sm font-semibold text-white border border-purple-500/60 rounded-xl hover:bg-purple-500/20 hover:border-purple-400 transition-all">
                無料で始める
              </button>
            </Link>
          </div>

          {/* Paid */}
          <div className="glass-card p-8 border-purple-500/50 relative overflow-hidden text-center">
            <div className="h-0.5 bg-gradient-to-r from-purple-500 to-blue-400 absolute top-0 left-0 right-0" />
            <span className="inline-block bg-gradient-to-r from-purple-600 to-blue-500 text-xs px-3 py-1 rounded-full font-medium mb-3">
              おすすめ
            </span>
            <p className="text-sm text-purple-300 font-medium mb-2">有料プラン</p>
            <div className="mb-1">
              <span className="text-5xl font-bold text-white">¥1,980</span>
              <span className="text-purple-200/50 text-sm ml-1">/月</span>
            </div>
            <p className="text-purple-200/50 text-sm mb-6">1日20回まで</p>
            <ul className="space-y-2.5 text-sm text-purple-100/80 mb-8 text-left inline-block">
              {["AIコーチング（1日20回）", "星座占い（1日10回）", "優先サポート"].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <span className="text-purple-400 text-base">✓</span>{f}
                </li>
              ))}
            </ul>
            <Link href="/sign-up">
              <button className="btn-primary w-full py-3 text-sm">今すぐ始める</button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
