"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { UserButton } from "@clerk/nextjs";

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

  return (
    <div className="gradient-bg min-h-screen flex">
      {/* Sidebar */}
      <aside className="w-64 glass-card m-4 p-4 flex flex-col rounded-2xl hidden md:flex">
        <div className="mb-8">
          <span className="text-3xl">🧭</span>
          <h1 className="text-lg font-bold mt-2 text-purple-300">インナーコンパス</h1>
        </div>

        <nav className="flex-1 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-base font-medium ${
                pathname === item.href
                  ? "bg-purple-600/50 text-white shadow-lg shadow-purple-500/10"
                  : "text-gray-300 hover:text-white hover:bg-white/8"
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
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-white/8 transition-all mb-1 text-base font-medium"
          >
            <span className="text-lg">💳</span>
            <span>プラン</span>
          </Link>
          <div className="flex items-center gap-3 px-4 py-3">
            <UserButton />
            <span className="text-gray-300 text-base">アカウント</span>
          </div>
        </div>
      </aside>

      {/* Mobile nav */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 glass-card border-t border-purple-500/20 p-2">
        <div className="flex justify-around">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-col items-center px-4 py-2 rounded-xl transition-all ${
                pathname === item.href ? "text-purple-400" : "text-gray-500"
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-xs mt-1">{item.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Main content */}
      <main className="flex-1 overflow-auto pb-20 md:pb-0">
        {children}
      </main>
    </div>
  );
}
