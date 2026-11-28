import Link from "next/link";
import { SignInButton, SignUpButton, SignedIn, SignedOut } from "@clerk/nextjs";

export default function LandingPage() {
  return (
    <div className="gradient-bg min-h-screen relative overflow-hidden">
      {/* Star background */}
      <div className="star-bg">
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={i}
            className="star"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              "--duration": `${2 + Math.random() * 3}s`,
              "--delay": `${Math.random() * 3}s`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 py-20 text-center">
        {/* Logo */}
        <div className="mb-8">
          <span className="text-6xl">🧭</span>
          <h1 className="text-4xl font-bold mt-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            インナーコンパス
          </h1>
          <p className="text-gray-400 mt-2 text-lg">内なる羅針盤を見つけよう</p>
        </div>

        {/* Hero */}
        <div className="glass-card p-10 mb-12">
          <h2 className="text-2xl font-semibold mb-4">
            AIコーチングと星座占いで<br />
            <span className="text-purple-400">本当の自分</span>と向き合う
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto leading-relaxed">
            悩みを打ち明け、AIコーチと対話することで、あなた自身の答えを見つけます。
            星座占いもあなたの内なる声を引き出すヒントになります。
          </p>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {[
            { icon: "💬", title: "AIコーチング", desc: "悩みや目標を対話形式で整理。毎日の気持ちに寄り添います。" },
            { icon: "⭐", title: "星座占い", desc: "今日の運勢とメッセージで、自分を見つめ直すきっかけに。" },
            { icon: "📖", title: "会話履歴", desc: "過去の気づきを振り返り、成長の軌跡を確認できます。" },
          ].map((f) => (
            <div key={f.title} className="glass-card p-6">
              <div className="text-3xl mb-3">{f.icon}</div>
              <h3 className="font-semibold mb-2">{f.title}</h3>
              <p className="text-gray-400 text-sm">{f.desc}</p>
            </div>
          ))}
        </div>

        {/* Pricing */}
        <div className="grid md:grid-cols-2 gap-6 mb-12 max-w-2xl mx-auto">
          <div className="glass-card p-6 text-left">
            <div className="text-purple-400 text-sm font-medium mb-2">無料トライアル</div>
            <div className="text-2xl font-bold mb-1">¥0</div>
            <div className="text-gray-400 text-sm mb-4">1ヶ月間 / 1日3回まで</div>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>✓ AIコーチング</li>
              <li>✓ 星座占い</li>
              <li>✓ 会話履歴保存</li>
            </ul>
          </div>
          <div className="glass-card p-6 text-left border-purple-500/50 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-purple-600 text-xs px-3 py-1 rounded-bl-lg">人気</div>
            <div className="text-purple-400 text-sm font-medium mb-2">有料プラン</div>
            <div className="text-2xl font-bold mb-1">¥1,980<span className="text-sm font-normal text-gray-400">/月</span></div>
            <div className="text-gray-400 text-sm mb-4">1日20回まで</div>
            <ul className="text-sm text-gray-300 space-y-1">
              <li>✓ AIコーチング（1日20回）</li>
              <li>✓ 星座占い（1日20回）</li>
              <li>✓ 優先サポート</li>
            </ul>
          </div>
        </div>

        {/* CTA */}
        <SignedOut>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <SignUpButton mode="modal">
              <button className="btn-primary text-lg px-8 py-4">
                無料で始める
              </button>
            </SignUpButton>
            <SignInButton mode="modal">
              <button className="glass-card px-8 py-4 text-gray-300 hover:text-white transition-colors">
                ログイン
              </button>
            </SignInButton>
          </div>
        </SignedOut>
        <SignedIn>
          <Link href="/dashboard">
            <button className="btn-primary text-lg px-8 py-4">
              ダッシュボードへ
            </button>
          </Link>
        </SignedIn>
      </div>
    </div>
  );
}
