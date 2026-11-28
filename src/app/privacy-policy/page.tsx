export default function PrivacyPolicyPage() {
  return (
    <div className="gradient-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-6 py-20">
        <p className="text-purple-400 text-sm font-medium mb-2">Legal</p>
        <h1 className="text-3xl font-bold mb-4">プライバシーポリシー</h1>
        <p className="text-gray-400 mb-12">本サービスにおける個人情報および利用情報の取扱いについて定めています。</p>

        <div className="glass-card p-8 space-y-8">
          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">1. 取得する情報</h2>
            <p className="text-gray-300">本サービスでは、メールアドレス、ログイン情報、会話内容、会話履歴、利用日時、課金状態に関する情報、Stripeに関連する顧客識別情報、お問い合わせ時に提供された情報を取得する場合があります。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">2. 利用目的</h2>
            <p className="text-gray-300">取得した情報は、ログイン認証、AIコーチング機能の提供、会話履歴の保存・表示、料金請求および課金状態の管理、サービス改善、お問い合わせ対応、不正利用対応のために利用します。</p>
            <p className="text-gray-300 mt-2">当方は、個人情報の保護に関する法律その他関連法令を踏まえ、取得した個人情報をあらかじめ示した利用目的の範囲内で取り扱います。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">3. 外部サービス</h2>
            <p className="text-gray-300">本サービスでは、Supabase、Anthropic（Claude AI）、Stripe、Vercel を利用します。サービス提供に必要な範囲で、これら外部サービスへ情報を送信する場合があります。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">4. 会話内容の取扱い</h2>
            <p className="text-gray-300">会話内容および履歴は、継続的なコーチング体験の提供、過去履歴の表示、AI応答生成、品質改善のために保存される場合があります。機微な内容を含む可能性があるため、第三者の秘密情報の入力にはご注意ください。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">5. 第三者提供</h2>
            <p className="text-gray-300">ユーザーの同意がある場合、法令に基づく場合、または認証・決済・運用に必要な委託先サービスへの提供を除き、個人情報を第三者へ提供しません。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">6. 保存期間と安全管理</h2>
            <p className="text-gray-300">サービス提供に必要な期間、情報を保存します。削除依頼があった場合は合理的な範囲で対応します。また、不正アクセスや漏えいの防止に努め、合理的な安全管理措置を講じます。</p>
            <p className="text-gray-300 mt-2">ユーザー本人から、個人情報の開示、訂正、利用停止、削除等の申し出があった場合は、本人確認のうえ、法令に従い合理的な範囲で対応します。</p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">7. お問い合わせ窓口</h2>
            <p className="text-gray-300">本ポリシーに関するお問い合わせ先：<br /><a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a></p>
          </section>

          <section>
            <h2 className="text-lg font-semibold mb-4 text-purple-300">8. 制定日・改定日</h2>
            <p className="text-gray-300">制定日：2026年11月29日</p>
          </section>
        </div>
      </div>
    </div>
  );
}
