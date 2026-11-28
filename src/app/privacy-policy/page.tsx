import Link from "next/link";
import Footer from "@/components/Footer";

export default function PrivacyPolicyPage() {
  const sections = [
    { title: "1. 取得する情報", body: "本サービスでは、メールアドレス、ログイン情報、会話内容、会話履歴、利用日時、課金状態に関する情報、Stripeに関連する顧客識別情報、お問い合わせ時に提供された情報を取得する場合があります。" },
    { title: "2. 利用目的", body: "取得した情報は、ログイン認証、AIコーチング機能の提供、会話履歴の保存・表示、料金請求および課金状態の管理、サービス改善、お問い合わせ対応、不正利用対応のために利用します。当方は、個人情報の保護に関する法律その他関連法令を踏まえ、取得した個人情報をあらかじめ示した利用目的の範囲内で取り扱います。" },
    { title: "3. 外部サービス", body: "本サービスでは、Supabase、Anthropic（Claude AI）、Stripe、Vercel を利用します。サービス提供に必要な範囲で、これら外部サービスへ情報を送信する場合があります。" },
    { title: "4. 会話内容の取扱い", body: "会話内容および履歴は、継続的なコーチング体験の提供、過去履歴の表示、AI応答生成、品質改善のために保存される場合があります。機微な内容を含む可能性があるため、第三者の秘密情報の入力にはご注意ください。" },
    { title: "5. 第三者提供", body: "ユーザーの同意がある場合、法令に基づく場合、または認証・決済・運用に必要な委託先サービスへの提供を除き、個人情報を第三者へ提供しません。" },
    { title: "6. 保存期間と安全管理", body: "サービス提供に必要な期間、情報を保存します。削除依頼があった場合は合理的な範囲で対応します。また、不正アクセスや漏えいの防止に努め、合理的な安全管理措置を講じます。ユーザー本人から開示・訂正・利用停止・削除等の申し出があった場合は、本人確認のうえ法令に従い合理的な範囲で対応します。" },
  ];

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
        <h1 className="text-3xl font-bold mb-4">プライバシーポリシー</h1>
        <p className="text-gray-400 mb-10">本サービスにおける個人情報および利用情報の取扱いについて定めています。</p>

        <div className="glass-card p-8 space-y-8">
          {sections.map(({ title, body }) => (
            <section key={title}>
              <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">{title}</h2>
              <p className="text-gray-300 leading-relaxed">{body}</p>
            </section>
          ))}

          <section>
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">7. お問い合わせ窓口</h2>
            <p className="text-gray-300">
              本ポリシーに関するお問い合わせ先：{" "}
              <a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a>
            </p>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">8. 制定日</h2>
            <p className="text-gray-300">制定日：2026年11月29日</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
