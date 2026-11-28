export default function AboutPage() {
  return (
    <div className="gradient-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-purple-400 text-sm font-medium mb-2">About</p>
        <h1 className="text-3xl font-bold mb-4">会社案内</h1>
        <p className="text-gray-400 mb-12">インナーコンパスを運営するクリエートプラスについてご紹介します。</p>

        <div className="space-y-6">
          <div className="glass-card p-8">
            <h2 className="text-lg font-semibold mb-6 text-purple-300">事業者情報</h2>
            <dl className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:gap-8">
                <dt className="text-gray-400 text-sm w-32 shrink-0">事業者名</dt>
                <dd className="text-gray-200">クリエートプラス</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-8">
                <dt className="text-gray-400 text-sm w-32 shrink-0">代表者</dt>
                <dd className="text-gray-200">片山晋</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-8">
                <dt className="text-gray-400 text-sm w-32 shrink-0">所在地</dt>
                <dd className="text-gray-200">請求があった場合遅滞なく開示いたします</dd>
              </div>
              <div className="flex flex-col sm:flex-row sm:gap-8">
                <dt className="text-gray-400 text-sm w-32 shrink-0">お問い合わせ</dt>
                <dd><a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a></dd>
              </div>
            </dl>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-lg font-semibold mb-4 text-purple-300">サービスについて</h2>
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
            <h2 className="text-lg font-semibold mb-4 text-purple-300">関連ページ</h2>
            <ul className="space-y-2">
              <li><a href="/terms" className="text-purple-400 hover:underline">利用規約</a></li>
              <li><a href="/privacy-policy" className="text-purple-400 hover:underline">プライバシーポリシー</a></li>
              <li><a href="/commercial-transactions" className="text-purple-400 hover:underline">特定商取引法に基づく表記</a></li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
