export default function TermsPage() {
  return (
    <div className="gradient-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-purple-400 text-sm font-medium mb-2">Legal</p>
        <h1 className="text-3xl font-bold mb-4">利用規約</h1>
        <p className="text-gray-400 mb-12">本サービスの利用条件および禁止事項、免責事項などを定めています。</p>

        <div className="glass-card p-8 space-y-8">
          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">1. サービス内容</h2>
            <p className="text-gray-300">本サービスは、AIコーチング、自己理解のための対話、会話履歴の保存その他関連機能を提供します。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">2. 利用登録</h2>
            <p className="text-gray-300">ユーザーは、運営者が定める方法により利用登録を行うものとします。虚偽情報の登録、不正利用のおそれ、本規約違反がある場合は、登録を拒否または取り消すことがあります。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">3. 料金と支払い</h2>
            <p className="text-gray-300">初回登録日から1か月間は無料で利用できます（1日5回まで）。無料期間終了後の継続利用には、月額1,980円の支払いが必要です。支払いはStripe等の決済事業者を通じて行われます。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">4. 会話内容と履歴</h2>
            <p className="text-gray-300">ユーザーが入力した会話内容や履歴は保存される場合があります。第三者の個人情報や秘密情報は必要以上に入力しないでください。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">5. 禁止事項</h2>
            <p className="text-gray-300">法令違反、公序良俗違反、不正アクセス、なりすまし、他者への迷惑行為、本サービスの営利目的での無断利用、権利侵害、虚偽登録、その他運営者が不適切と判断する行為を禁止します。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">6. 免責</h2>
            <p className="text-gray-300">本サービスは思考整理を支援するものであり、医療、診断、法律、投資等の専門的助言を提供するものではありません。AIによる応答には不正確または不完全な内容が含まれる可能性があります。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">7. 準拠法等</h2>
            <p className="text-gray-300">本規約の準拠法は日本法とし、紛争が生じた場合には運営者所在地を管轄する裁判所を第一審の専属的合意管轄裁判所とします。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">8. 運営者情報</h2>
            <dl className="space-y-2 text-gray-300">
              <div><dt className="text-gray-400 text-sm">運営者名</dt><dd>クリエートプラス</dd></div>
              <div><dt className="text-gray-400 text-sm">連絡先</dt><dd><a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a></dd></div>
            </dl>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">9. 制定日</h2>
            <p className="text-gray-300">制定日：2026年11月29日</p>
          </section>
        </div>
      </div>
    </div>
  );
}
