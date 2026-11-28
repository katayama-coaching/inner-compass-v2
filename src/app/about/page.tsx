import Link from "next/link";
import Footer from "@/components/Footer";

export default function AboutPage() {
  return (
    <div className="gradient-bg min-h-screen flex flex-col">
      <nav className="flex items-center justify-between max-w-5xl mx-auto px-6 py-6 w-full">
        <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <span className="text-2xl">🧭</span>
          <span className="font-bold">インナーコンパス</span>
        </Link>
        <Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">← トップへ戻る</Link>
      </nav>

      <div className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full">
        <p className="text-purple-400 text-sm font-medium mb-2">About</p>
        <h1 className="text-3xl font-bold mb-4">会社案内</h1>
        <p className="text-gray-400 mb-10">インナーコンパスを運営するクリエートプラスについてご紹介します。</p>

        <div className="space-y-5">
          <div className="glass-card p-8">
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-6">事業者情報</h2>
            <dl className="space-y-4">
              {[
                { label: "事業者名", value: "クリエートプラス" },
                { label: "代表者", value: "片山晋" },
                { label: "所在地", value: "請求があった場合遅滞なく開示いたします" },
              ].map(({ label, value }) => (
                <div key={label} className="flex flex-col sm:flex-row sm:gap-8">
                  <dt className="text-gray-500 text-xs w-28 shrink-0 mb-0.5">{label}</dt>
                  <dd className="text-gray-200">{value}</dd>
                </div>
              ))}
              <div className="flex flex-col sm:flex-row sm:gap-8">
                <dt className="text-gray-500 text-xs w-28 shrink-0 mb-0.5">お問い合わせ</dt>
                <dd><a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a></dd>
              </div>
            </dl>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-4">サービスについて</h2>
            <p className="text-gray-300 leading-relaxed">
              インナーコンパスは、AIコーチングと星座占いを組み合わせた自己理解サービスです。
              日々の悩みや目標をAIと対話することで、あなた自身の答えを見つけるお手伝いをします。
            </p>
            <p className="text-gray-300 leading-relaxed mt-4">
              「内なる羅針盤を見つけよう」をコンセプトに、自分自身の声に耳を傾け、
              本当にやりたいことや大切にしたい価値観を明確にするためのサービスを提供しています。
            </p>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-4">関連ページ</h2>
            <ul className="space-y-3">
              {[
                { href: "/terms", label: "利用規約" },
                { href: "/privacy-policy", label: "プライバシーポリシー" },
                { href: "/commercial-transactions", label: "特定商取引法に基づく表記" },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-purple-400 hover:text-purple-300 transition-colors hover:underline">{label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
