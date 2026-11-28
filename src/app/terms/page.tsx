import Link from "next/link";
import Footer from "@/components/Footer";

export default function TermsPage() {
  const sections = [
    { title: "1. サービス内容", body: "本サービスは、AIコーチング、自己理解のための対話、会話履歴の保存その他関連機能を提供します。" },
    { title: "2. 利用登録", body: "ユーザーは、運営者が定める方法により利用登録を行うものとします。虚偽情報の登録、不正利用のおそれ、本規約違反がある場合は、登録を拒否または取り消すことがあります。" },
    { title: "3. 料金と支払い", body: "初回登録日から1か月間は無料で利用できます（1日5回まで）。無料期間終了後の継続利用には、月額1,980円の支払いが必要です。支払いはStripe等の決済事業者を通じて行われます。" },
    { title: "4. 会話内容と履歴", body: "ユーザーが入力した会話内容や履歴は保存される場合があります。第三者の個人情報や秘密情報は必要以上に入力しないでください。" },
    { title: "5. 禁止事項", body: "法令違反、公序良俗違反、不正アクセス、なりすまし、他者への迷惑行為、本サービスの営利目的での無断利用、権利侵害、虚偽登録、その他運営者が不適切と判断する行為を禁止します。" },
    { title: "6. 免責", body: "本サービスは思考整理を支援するものであり、医療、診断、法律、投資等の専門的助言を提供するものではありません。AIによる応答には不正確または不完全な内容が含まれる可能性があります。" },
    { title: "7. 準拠法等", body: "本規約の準拠法は日本法とし、紛争が生じた場合には運営者所在地を管轄する裁判所を第一審の専属的合意管轄裁判所とします。" },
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
        <h1 className="text-3xl font-bold mb-4">利用規約</h1>
        <p className="text-gray-400 mb-10">本サービスの利用条件および禁止事項、免責事項などを定めています。</p>

        <div className="glass-card p-8 space-y-8">
          {sections.map(({ title, body }) => (
            <section key={title}>
              <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">{title}</h2>
              <p className="text-gray-300 leading-relaxed">{body}</p>
            </section>
          ))}

          <section>
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">8. 運営者情報</h2>
            <dl className="space-y-2 text-gray-300">
              <div><dt className="text-gray-500 text-xs mb-0.5">運営者名</dt><dd>クリエートプラス</dd></div>
              <div><dt className="text-gray-500 text-xs mb-0.5">連絡先</dt><dd><a href="mailto:ookura6882@gmail.com" className="text-purple-400 hover:underline">ookura6882@gmail.com</a></dd></div>
            </dl>
          </section>

          <section>
            <h2 className="text-sm font-semibold text-purple-300 uppercase tracking-wider mb-3">9. 制定日</h2>
            <p className="text-gray-300">制定日：2026年11月29日</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
