import Link from "next/link";
import Footer from "@/components/Footer";

export default function CommercialTransactionsPage() {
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
        <p className="text-purple-400 text-sm font-medium mb-2">Legal</p>
        <h1 className="text-3xl font-bold mb-4">特定商取引法に基づく表記</h1>
        <p className="text-gray-400 mb-10">課金制サービスの提供にあたり必要となる表示事項をまとめています。</p>

        <div className="glass-card p-8 space-y-8">
          {[
            {
              title: "1. 事業者情報",
              content: (
                <dl className="space-y-3 text-gray-300">
                  <div><dt className="text-gray-500 text-xs mb-0.5">販売事業者名</dt><dd>クリエートプラス</dd></div>
                  <div><dt className="text-gray-500 text-xs mb-0.5">運営責任者</dt><dd>片山晋</dd></div>
                  <div><dt className="text-gray-500 text-xs mb-0.5">所在地</dt><dd>請求があった場合遅滞なく開示いたします</dd></div>
                  <div><dt className="text-gray-500 text-xs mb-0.5">連絡先</dt><dd><a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a></dd></div>
                </dl>
              ),
            },
            { title: "2. 販売価格", content: <p className="text-gray-300">月額1,980円（税込）</p> },
            { title: "3. 支払方法と支払時期", content: <p className="text-gray-300">Stripeによるクレジットカード決済を利用し、申込時または各契約更新時に課金されます。</p> },
            { title: "4. 提供時期", content: <p className="text-gray-300">決済完了後、直ちに利用可能となります。初回登録日から1か月間は無料期間を設けています。</p> },
            { title: "5. 返品・キャンセル", content: <p className="text-gray-300">デジタルサービスの性質上、購入後の返品は原則として受け付けません。ただし、法令に基づく場合または運営者が別途認める場合を除きます。</p> },
            { title: "6. 解約方法", content: <p className="text-gray-300">ユーザーは、Stripeのカスタマーポータルまたは運営者が指定する方法により、次回更新日前までに解約手続を行うことができます。</p> },
            { title: "7. 制定日", content: <p className="text-gray-300">2026年11月29日</p> },
          ].map(({ title, content }) => (
            <section key={title}>
              <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">{title}</h2>
              {content}
            </section>
          ))}
        </div>
      </div>

      <Footer />
    </div>
  );
}
