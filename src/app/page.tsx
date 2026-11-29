"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import StarBackground from "@/components/StarBackground";
import Footer from "@/components/Footer";

const TOPIC_CARDS = [
  { icon: "💼", label: "仕事のモヤモヤを整理したい", iconBg: "#3b82f620", borderColor: "#3b82f640" },
  { icon: "🎯", label: "目標が立てられない", iconBg: "#ef444420", borderColor: "#ef444440" },
  { icon: "👥", label: "人間関係で悩んでいる", iconBg: "#22c55e20", borderColor: "#22c55e40" },
  { icon: "🧭", label: "キャリアの転換期にある", iconBg: "#f9731620", borderColor: "#f9731640" },
  { icon: "⭐", label: "自分の強みがわからない", iconBg: "#eab30820", borderColor: "#eab30840" },
  { icon: "⚡", label: "やる気が出ない・燃え尽きた", iconBg: "#a855f720", borderColor: "#a855f740" },
];

const FEATURES = [
  "AIコーチング（GROWモデル採用）",
  "毎日の星座占い（総合・愛・仕事・金運）",
  "完全非公開・外部共有なし",
  "24時間いつでも利用可能",
];

export default function LandingPage() {
  const { isSignedIn } = useUser();

  return (
    <div className="gradient-bg min-h-screen relative overflow-hidden">
      <StarBackground />

      {/* Nav */}
      <nav className="relative z-10 flex items-center justify-between max-w-5xl mx-auto px-6 py-5">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🧭</span>
          <div>
            <span className="font-bold text-base tracking-tight text-white">INNER COMPASS</span>
            <span
              className="ml-2 text-xs font-semibold px-2 py-0.5 rounded-full"
              style={{ background: "#7c3aed40", border: "1px solid #7c3aed60", color: "#c4b5fd" }}
            >
              AI COACHING
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {isSignedIn ? (
            <Link href="/dashboard">
              <button className="btn-primary px-5 py-2 text-sm">ダッシュボード →</button>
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
      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-12 pb-16 text-center">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm mb-8"
          style={{ background: "#7c3aed15", border: "1px solid #7c3aed40", color: "#c4b5fd" }}
        >
          <span
            className="w-2 h-2 rounded-full"
            style={{ background: "#a855f7", boxShadow: "0 0 6px #a855f7" }}
          />
          AI COACHING SESSION
        </div>

        {/* Main headline */}
        <h1 className="text-5xl md:text-6xl font-bold mb-5 leading-tight text-white">
          あなたの内側に、<br />答えはある。
        </h1>

        <p className="text-gray-400 text-lg max-w-lg mx-auto mb-10 leading-relaxed">
          思考を整理し、本当にやりたいことを見つけよう。<br />
          コーチングが初めての方も、壁打ちにも。
        </p>

        {/* CTA */}
        {isSignedIn ? (
          <Link href="/dashboard">
            <button className="btn-primary text-base px-10 py-4">
              ダッシュボードへ →
            </button>
          </Link>
        ) : (
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-3">
            <Link href="/sign-up">
              <button className="btn-primary text-base px-10 py-4">
                まずは無料で試す →
              </button>
            </Link>
            <Link href="/sign-in">
              <button
                className="px-10 py-4 text-gray-300 hover:text-white transition-colors text-base rounded-xl"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.15)" }}
              >
                ログイン
              </button>
            </Link>
          </div>
        )}
        <p className="text-gray-600 text-sm">登録不要・1ヶ月間無料でお試し</p>

        {/* 3 Metrics */}
        <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto mt-10">
          {[
            { label: "1ヶ月間無料", sub: "登録不要" },
            { label: "¥1,980", sub: "月額" },
            { label: "24時間対応", sub: "スマホで" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded-2xl px-4 py-5 text-center"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <p className="text-xs text-gray-500 mb-1">{m.sub}</p>
              <p className="font-bold text-white text-xl">{m.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Topic Cards */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-16">
        <p className="text-center text-sm text-gray-500 mb-6 tracking-wider uppercase">
          こんな悩みに寄り添います
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {TOPIC_CARDS.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl p-4 flex items-center gap-3 transition-all hover:-translate-y-0.5"
              style={{
                background: "rgba(255,255,255,0.03)",
                border: `1px solid ${card.borderColor}`,
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                style={{ background: card.iconBg }}
              >
                {card.icon}
              </div>
              <span className="text-sm font-medium leading-tight" style={{ color: "#e2e8f0" }}>
                {card.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Features checklist */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-16">
        <div
          className="rounded-3xl p-8 max-w-lg mx-auto"
          style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
        >
          <p className="text-sm text-gray-500 mb-5 text-center tracking-wider uppercase">
            ご購読に含まれる機能
          </p>
          <ul className="space-y-3">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span
                  className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 text-xs"
                  style={{ background: "#7c3aed30", color: "#c4b5fd" }}
                >
                  ✓
                </span>
                <span className="text-sm" style={{ color: "#cbd5e1" }}>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Pricing CTA */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 pb-24">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">シンプルな料金プラン</h2>
          <p className="text-gray-500">まずは登録不要で1ヶ月間無料でお試しいただけます</p>
        </div>
        <div className="grid md:grid-cols-2 gap-5 max-w-2xl mx-auto">
          {/* Free */}
          <div
            className="rounded-2xl p-7"
            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.1)" }}
          >
            <p className="text-xs text-gray-500 font-medium mb-2 uppercase tracking-wider">無料トライアル</p>
            <div className="mb-1">
              <span className="text-5xl font-bold text-white">¥0</span>
            </div>
            <p className="text-gray-500 text-sm mb-6">1ヶ月間 / 1日5回まで</p>
            <ul className="space-y-2 text-sm mb-7">
              {["AIコーチング", "星座占い（1日2回）", "会話履歴保存"].map((f) => (
                <li key={f} className="flex items-center gap-2.5" style={{ color: "#94a3b8" }}>
                  <span style={{ color: "#7c3aed" }}>✓</span>{f}
                </li>
              ))}
            </ul>
            <Link href="/sign-up">
              <button
                className="w-full py-3 text-sm font-semibold text-white rounded-xl transition-all hover:bg-white/10"
                style={{ border: "1px solid rgba(124,58,237,0.5)" }}
              >
                無料で始める
              </button>
            </Link>
          </div>

          {/* Paid */}
          <div
            className="rounded-2xl p-7 relative overflow-hidden"
            style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.4)" }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: "linear-gradient(to right, #7c3aed, #3b82f6)" }}
            />
            <span
              className="inline-block text-xs px-3 py-1 rounded-full font-medium mb-3"
              style={{ background: "linear-gradient(to right, #7c3aed, #3b82f6)", color: "#fff" }}
            >
              おすすめ
            </span>
            <p className="text-xs text-purple-300 font-medium mb-2 uppercase tracking-wider">有料プラン</p>
            <div className="mb-1">
              <span className="text-5xl font-bold text-white">¥1,980</span>
              <span className="text-gray-500 text-sm ml-1">/月</span>
            </div>
            <p className="text-gray-500 text-sm mb-6">1日20回まで</p>
            <ul className="space-y-2 text-sm mb-7">
              {["AIコーチング（1日20回）", "星座占い（1日10回）", "優先サポート"].map((f) => (
                <li key={f} className="flex items-center gap-2.5" style={{ color: "#c4b5fd" }}>
                  <span style={{ color: "#a855f7" }}>✓</span>{f}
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
