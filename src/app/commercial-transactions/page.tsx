export default function CommercialTransactionsPage() {
  return (
    <div className="gradient-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-purple-400 text-sm font-medium mb-2">Legal</p>
        <h1 className="text-3xl font-bold mb-4">特定商取引法に基づく表記</h1>
        <p className="text-gray-400 mb-12">課金制サービスの提供にあたり必要となる表示事項をまとめています。</p>

        <div className="glass-card p-8 space-y-8">
          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">1. 事業者情報</h2>
            <dl className="space-y-3 text-gray-300">
              <div><dt className="text-gray-400 text-sm">販売事業者名</dt><dd>クリエートプラス</dd></div>
              <div><dt className="text-gray-400 text-sm">運営責任者</dt><dd>片山晋</dd></div>
              <div><dt className="text-gray-400 text-sm">所在地</dt><dd>請求があった場合遅滞なく開示いたします</dd></div>
              <div><dt className="text-gray-400 text-sm">連絡先</dt><dd>ookura6882@gmail.com</dd></div>
            </dl>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">2. 販売価格</h2>
            <p className="text-gray-300">月額1,980円です。税込表示です。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">3. 支払方法と支払時期</h2>
            <p className="text-gray-300">Stripeによるクレジットカード決済を利用し、申込時または各契約更新時に課金されます。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">4. 提供時期</h2>
            <p className="text-gray-300">決済完了後、直ちに利用可能となります。初回登録日から1か月間は無料期間を設けています。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">5. 返品・キャンセル</h2>
            <p className="text-gray-300">デジタルサービスの性質上、購入後の返品は原則として受け付けません。ただし、法令に基づく場合または運営者が別途認める場合を除きます。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">6. 解約方法</h2>
            <p className="text-gray-300">ユーザーは、Stripeのカスタマーポータルまたは運営者が指定する方法により、次回更新日前までに解約手続を行うことができます。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">7. 制定日</h2>
            <p className="text-gray-300">2026年11月29日</p>
          </section>
        </div>
      </div>
    </div>
  );
}
