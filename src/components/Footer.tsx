import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 mt-20">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🧭</span>
            <div>
              <p className="font-semibold text-white">インナーコンパス</p>
              <p className="text-xs text-gray-500">クリエートプラス</p>
            </div>
          </div>

          <nav className="flex flex-wrap justify-center gap-6 text-sm text-gray-500">
            <Link href="/about" className="hover:text-purple-400 transition-colors">会社案内</Link>
            <Link href="/terms" className="hover:text-purple-400 transition-colors">利用規約</Link>
            <Link href="/privacy-policy" className="hover:text-purple-400 transition-colors">プライバシーポリシー</Link>
            <Link href="/commercial-transactions" className="hover:text-purple-400 transition-colors">特定商取引法</Link>
          </nav>

          <p className="text-xs text-gray-600">© 2026 クリエートプラス</p>
        </div>
      </div>
    </footer>
  );
}
