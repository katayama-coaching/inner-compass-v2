import Link from "next/link";

const legalLinks = [
  { href: "/about", label: "会社案内" },
  { href: "/terms", label: "利用規約" },
  { href: "/privacy-policy", label: "プライバシーポリシー" },
  { href: "/commercial-transactions", label: "特定商取引法" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/8 mt-20">
      <div className="max-w-5xl mx-auto px-6 py-12 text-center">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-6">
          <span className="text-2xl">🧭</span>
          <div className="text-left">
            <p className="font-semibold text-white leading-tight">インナーコンパス</p>
            <p className="text-xs text-purple-300/50">クリエートプラス</p>
          </div>
        </div>

        {/* Legal links with separators */}
        <nav className="flex flex-wrap justify-center items-center gap-y-2 text-sm text-purple-200/50 mb-6">
          {legalLinks.map((link, i) => (
            <span key={link.href} className="flex items-center">
              <Link href={link.href} className="hover:text-purple-300 transition-colors px-3">
                {link.label}
              </Link>
              {i < legalLinks.length - 1 && (
                <span className="text-purple-500/30 select-none">·</span>
              )}
            </span>
          ))}
        </nav>

        <p className="text-xs text-purple-300/30">© 2026 クリエートプラス</p>
      </div>
    </footer>
  );
}
