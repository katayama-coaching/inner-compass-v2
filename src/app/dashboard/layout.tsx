"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";
import { useEffect } from "react";

const navItems = [
  { href: "/dashboard", label: "ホーム", icon: "🏠" },
  { href: "/dashboard/coaching", label: "コーチング", icon: "💬" },
  { href: "/dashboard/horoscope", label: "星座占い", icon: "⭐" },
  { href: "/dashboard/history", label: "履歴", icon: "📖" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  useEffect(() => {
    fetch("/api/user", { method: "POST" });
  }, []);

  return (
    <div className="gradient-bg h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 glass-card m-4 p-5 flex flex-col rounded-2xl hidden md:flex">
        <Link href="/" className="block mb-8 hover:opacity-80 transition-opacity">
          <span className="text-3xl">🧭</span>
          <h1 className="text-lg font-bold mt-2 text-white">インナーコンパス</h1>
          <p className="text-purple-300/70 text-xs mt-0.5">内なる羅針盤</p>
        </Link>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-base font-medium ${
                pathname === item.href
                  ? "bg-purple-600/60 text-white shadow-lg shadow-purple-500/20 border border-purple-500/40"
                  : "text-purple-100/80 hover:text-white hover:bg-white/10"
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-white/10">
          <Link
            href="/dashboard/billing"
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-purple-100/80 hover:text-white hover:bg-white/10 transition-all mb-1 text-base font-medium"
          >
            <span className="text-lg">💳</span>
            <span>プラン</span>
          </Link>
          <div className="flex items-center gap-3 px-4 py-3">
            <UserButton />
            <span className="text-purple-100/80 text-base">アカウント</span>
          </div>

          {/* Legal links */}
          <div className="pt-3 mt-1 border-t border-white/5">
            <div className="flex flex-wrap gap-x-3 gap-y-1.5 px-2">
              {[
                { href: "/about", label: "会社案内" },
                { href: "/terms", label: "利用規約" },
                { href: "/privacy-policy", label: "プライバシー" },
                { href: "/commercial-transactions", label: "特定商取引法" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  className="text-xs text-purple-300/50 hover:text-purple-200 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-purple-500/30 p-2">
        <div className="flex justify-around">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center px-4 py-2 rounded-xl transition-all ${
                pathname === item.href ? "text-white" : "text-purple-200/60"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-hidden pb-20 md:pb-0 flex flex-col">
        {children}
      </main>
    </div>
  );
}
