"use client";

import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import StarBackground from "@/components/StarBackground";
import Footer from "@/components/Footer";

const TOPIC_CARDS = [
  { icon: "💼", label: "仕事のモヤモヤを整理したい", color: "#6366f1" },
  { icon: "🎯", label: "目標が立てられない", color: "#ef4444" },
  { icon: "👥", label: "人間関係で悩んでいる", color: "#22c55e" },
  { icon: "🧭", label: "キャリアの転換期にある", color: "#f97316" },
  { icon: "⭐", label: "自分の強みがわからない", color: "#eab308" },
  { icon: "⚡", label: "やる気が出ない・燃え尽きた", color: "#a855f7" },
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
    <div style={{ background: "#0b0b12", minHeight: "100vh", position: "relative", overflow: "hidden" }}>
      <StarBackground />

      {/* Nav */}
      <nav style={{ position: "relative", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "space-between", maxWidth: 900, margin: "0 auto", padding: "20px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 22 }}>🧭</span>
          <span style={{ fontWeight: 700, fontSize: 15, color: "#fff", letterSpacing: "0.05em" }}>INNER COMPASS</span>
          <span style={{
            fontSize: 10,
            fontWeight: 600,
            padding: "2px 8px",
            borderRadius: 20,
            background: "rgba(139,92,246,0.25)",
            border: "1px solid rgba(139,92,246,0.5)",
            color: "#c4b5fd",
            letterSpacing: "0.08em",
          }}>AI COACHING</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {isSignedIn ? (
            <Link href="/dashboard">
              <button className="btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>ダッシュボード</button>
            </Link>
          ) : (
            <>
              <Link href="/sign-in" style={{ fontSize: 13, color: "#9ca3af" }}>ログイン</Link>
              <Link href="/sign-up">
                <button className="btn-primary" style={{ padding: "8px 20px", fontSize: 13 }}>無料で始める</button>
              </Link>
            </>
          )}
        </div>
      </nav>

      {/* Hero */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 900, margin: "0 auto", padding: "40px 24px 48px", textAlign: "center" }}>

        {/* Badge */}
        <div style={{
          display: "inline-flex", alignItems: "center", gap: 8,
          background: "rgba(139,92,246,0.12)",
          border: "1px solid rgba(139,92,246,0.35)",
          borderRadius: 999, padding: "6px 16px",
          fontSize: 12, color: "#c4b5fd",
          marginBottom: 28, letterSpacing: "0.06em",
        }}>
          <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7", display: "block" }} />
          AI COACHING SESSION
        </div>

        {/* Headline */}
        <h1 style={{ fontSize: "clamp(36px, 6vw, 58px)", fontWeight: 800, lineHeight: 1.2, color: "#fff", marginBottom: 16 }}>
          あなたの内側に、<br />答えはある。
        </h1>

        <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.75, marginBottom: 32, maxWidth: 440, margin: "0 auto 32px" }}>
          思考を整理し、本当にやりたいことを見つけよう。<br />
          コーチングが初めての方も、壁打ちにも。
        </p>

        {/* CTA */}
        {isSignedIn ? (
          <Link href="/dashboard">
            <button className="btn-primary" style={{ fontSize: 15, padding: "14px 40px" }}>ダッシュボードへ →</button>
          </Link>
        ) : (
          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/sign-up">
              <button className="btn-primary" style={{ fontSize: 15, padding: "14px 36px" }}>まずは無料で試す →</button>
            </Link>
            <Link href="/sign-in">
              <button style={{
                fontSize: 15, padding: "14px 36px", borderRadius: 12,
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.12)",
                color: "#9ca3af", cursor: "pointer",
              }}>ログイン</button>
            </Link>
          </div>
        )}
        <p style={{ color: "#6b7280", fontSize: 12, marginTop: 10 }}>登録不要・1ヶ月間無料でお試し</p>

        {/* 3 Metrics — always in a row */}
        <div style={{ display: "flex", gap: 10, maxWidth: 480, margin: "32px auto 0" }}>
          {[
            { top: "登録不要", bottom: "1ヶ月間無料" },
            { top: "月額", bottom: "¥1,980" },
            { top: "スマホで", bottom: "24時間対応" },
          ].map((m) => (
            <div key={m.bottom} style={{
              flex: 1,
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 14,
              padding: "14px 8px",
              textAlign: "center",
            }}>
              <p style={{ color: "#9ca3af", fontSize: 11, marginBottom: 4 }}>{m.top}</p>
              <p style={{ color: "#e2e8f0", fontWeight: 700, fontSize: 14 }}>{m.bottom}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Topic Cards — 2-column grid */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 900, margin: "0 auto", padding: "0 24px 48px" }}>
        <p style={{ textAlign: "center", fontSize: 11, color: "#9ca3af", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>
          こんな悩みに寄り添います
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {TOPIC_CARDS.map((card) => (
            <div key={card.label} style={{
              display: "flex", alignItems: "center", gap: 12,
              background: "rgba(255,255,255,0.025)",
              border: `1px solid ${card.color}30`,
              borderLeft: `3px solid ${card.color}80`,
              borderRadius: 12,
              padding: "12px 14px",
            }}>
              <span style={{
                width: 34, height: 34, borderRadius: 9,
                background: `${card.color}20`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 16, flexShrink: 0,
              }}>{card.icon}</span>
              <span style={{ color: "#f1f5f9", fontSize: 13, lineHeight: 1.4, fontWeight: 500 }}>
                {card.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Features checklist */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 900, margin: "0 auto", padding: "0 24px 48px" }}>
        <div style={{
          background: "rgba(139,92,246,0.06)",
          border: "1px solid rgba(139,92,246,0.2)",
          borderRadius: 20,
          padding: "28px 32px",
          maxWidth: 480,
          margin: "0 auto",
        }}>
          <p style={{ fontSize: 11, color: "#9ca3af", letterSpacing: "0.1em", textTransform: "uppercase", textAlign: "center", marginBottom: 20 }}>
            ご購読に含まれる機能
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FEATURES.map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{
                  width: 20, height: 20, borderRadius: "50%",
                  background: "rgba(139,92,246,0.25)",
                  color: "#c4b5fd",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 11, flexShrink: 0, fontWeight: 700,
                }}>✓</span>
                <span style={{ color: "#e2e8f0", fontSize: 13 }}>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Pricing */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 900, margin: "0 auto", padding: "0 24px 80px" }}>
        <h2 style={{ textAlign: "center", fontSize: 26, fontWeight: 700, color: "#fff", marginBottom: 8 }}>シンプルな料金プラン</h2>
        <p style={{ textAlign: "center", color: "#9ca3af", fontSize: 14, marginBottom: 28 }}>まずは登録不要で1ヶ月間無料でお試しいただけます</p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, maxWidth: 580, margin: "0 auto" }}>
          {/* Free */}
          <div style={{
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 18, padding: "28px 24px",
          }}>
            <p style={{ color: "#9ca3af", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>無料トライアル</p>
            <p style={{ color: "#fff", fontSize: 36, fontWeight: 800, marginBottom: 2 }}>¥0</p>
            <p style={{ color: "#9ca3af", fontSize: 12, marginBottom: 20 }}>1ヶ月間 / 1日5回まで</p>
            {["AIコーチング", "星座占い（1日2回）", "会話履歴保存"].map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ color: "#a855f7", fontSize: 13 }}>✓</span>
                <span style={{ color: "#d1d5db", fontSize: 13 }}>{f}</span>
              </div>
            ))}
            <Link href="/sign-up">
              <button style={{
                width: "100%", marginTop: 20, padding: "10px 0",
                fontSize: 13, fontWeight: 600, color: "#e2e8f0",
                background: "transparent",
                border: "1px solid rgba(139,92,246,0.4)",
                borderRadius: 10, cursor: "pointer",
              }}>無料で始める</button>
            </Link>
          </div>

          {/* Paid */}
          <div style={{
            background: "rgba(139,92,246,0.1)",
            border: "1px solid rgba(139,92,246,0.4)",
            borderRadius: 18, padding: "28px 24px",
            position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 2,
              background: "linear-gradient(to right, #7c3aed, #3b82f6)",
            }} />
            <span style={{
              display: "inline-block", fontSize: 10, fontWeight: 700,
              padding: "2px 10px", borderRadius: 20, marginBottom: 8,
              background: "linear-gradient(to right, #7c3aed, #3b82f6)", color: "#fff",
            }}>おすすめ</span>
            <p style={{ color: "#c4b5fd", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>有料プラン</p>
            <p style={{ color: "#fff", fontSize: 36, fontWeight: 800, marginBottom: 2 }}>¥1,980</p>
            <p style={{ color: "#9ca3af", fontSize: 12, marginBottom: 20 }}>月額 / 1日20回まで</p>
            {["AIコーチング（1日20回）", "星座占い（1日10回）", "優先サポート"].map((f) => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ color: "#c084fc", fontSize: 13 }}>✓</span>
                <span style={{ color: "#e2e8f0", fontSize: 13 }}>{f}</span>
              </div>
            ))}
            <Link href="/sign-up">
              <button className="btn-primary" style={{ width: "100%", marginTop: 20, padding: "10px 0", fontSize: 13 }}>
                今すぐ始める
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position: "relative", zIndex: 10 }}>
        <Footer />
      </div>
    </div>
  );
}
