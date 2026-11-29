export const dynamic = "force-dynamic";

import { currentUser } from "@clerk/nextjs/server";
import Link from "next/link";
import { supabaseAdmin } from "@/lib/supabase";

async function ensureUser(userId: string, email: string) {
  const { data } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("id", userId)
    .single();

  if (!data) {
    await supabaseAdmin.from("users").insert({
      id: userId,
      email,
      subscription_status: "trial",
    });
  }
}

async function getUserStatus(userId: string) {
  const today = new Date().toISOString().split("T")[0];

  const [userRes, coachingRes, horoscopeRes] = await Promise.all([
    supabaseAdmin.from("users").select("subscription_status, trial_ends_at").eq("id", userId).single(),
    supabaseAdmin.from("daily_usage").select("count").eq("user_id", userId).eq("date", today).eq("type", "coaching").single(),
    supabaseAdmin.from("daily_usage").select("count").eq("user_id", userId).eq("date", today).eq("type", "horoscope").single(),
  ]);

  const plan = userRes.data?.subscription_status ?? "trial";
  const coachingLimit = plan === "active" ? 20 : 5;
  const horoscopeLimit = plan === "active" ? 20 : 2;
  const coachingCount = coachingRes.data?.count ?? 0;
  const horoscopeCount = horoscopeRes.data?.count ?? 0;
  const trialEndsAt = userRes.data?.trial_ends_at;
  const isTrialExpired = plan === "trial" && trialEndsAt && new Date(trialEndsAt) < new Date();

  return {
    plan,
    coachingLimit, coachingCount, coachingRemaining: Math.max(0, coachingLimit - coachingCount),
    horoscopeLimit, horoscopeCount, horoscopeRemaining: Math.max(0, horoscopeLimit - horoscopeCount),
    isTrialExpired,
  };
}

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) return null;

  await ensureUser(user.id, user.emailAddresses[0]?.emailAddress ?? "");
  const status = await getUserStatus(user.id);

  return (
    <div className="p-6 max-w-3xl mx-auto overflow-y-auto h-full">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          こんにちは、{user.firstName ?? "あなた"} さん 👋
        </h1>
        <p className="text-purple-200/80 mt-1 text-base">今日も内なる声に耳を傾けましょう</p>
      </div>

      {/* Status card */}
      <div className="glass-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <span className="text-base text-gray-200 font-medium">今日の利用状況</span>
          <span className={`text-sm px-3 py-1 rounded-full font-medium ${
            status.plan === "active" ? "bg-purple-600/40 text-purple-200" : "bg-white/10 text-gray-300"
          }`}>
            {status.plan === "active" ? "有料プラン" : "無料トライアル"}
          </span>
        </div>

        {status.isTrialExpired ? (
          <div className="text-center py-4">
            <p className="text-yellow-300 text-base mb-3">トライアル期間が終了しました</p>
            <Link href="/dashboard/billing">
              <button className="btn-primary">有料プランに登録する</button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Coaching usage */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-gray-300">💬 コーチング</span>
                <span className="text-sm text-purple-300 font-medium">
                  {status.coachingCount} / {status.coachingLimit} 回
                </span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-purple-500 to-blue-400 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min((status.coachingCount / status.coachingLimit) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">残り {status.coachingRemaining} 回</p>
            </div>
            {/* Horoscope usage */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm text-gray-300">⭐ 星座占い</span>
                <span className="text-sm text-purple-300 font-medium">
                  {status.horoscopeCount} / {status.horoscopeLimit} 回
                </span>
              </div>
              <div className="w-full bg-white/10 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-yellow-500 to-orange-400 h-2 rounded-full transition-all"
                  style={{ width: `${Math.min((status.horoscopeCount / status.horoscopeLimit) * 100, 100)}%` }}
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">残り {status.horoscopeRemaining} 回</p>
            </div>
          </div>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {[
          { href: "/dashboard/coaching", emoji: "💬", title: "AIコーチング", desc: "今の気持ちや悩みを話してみましょう", hoverBorder: "hover:border-purple-400/60" },
          { href: "/dashboard/horoscope", emoji: "⭐", title: "星座占い", desc: "今日の星からのメッセージを受け取る", hoverBorder: "hover:border-purple-400/60" },
          { href: "/dashboard/history", emoji: "📖", title: "会話履歴", desc: "過去の気づきを振り返る", hoverBorder: "hover:border-purple-400/60" },
        ].map((item) => (
          <Link key={item.href} href={item.href} className="block">
            <div className={`glass-card p-6 ${item.hoverBorder} transition-all cursor-pointer hover:-translate-y-1 duration-200`}>
              <div className="text-4xl mb-3">{item.emoji}</div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-purple-200/80 text-base">{item.desc}</p>
            </div>
          </Link>
        ))}

        {status.plan !== "active" && (
          <Link href="/dashboard/billing" className="block">
            <div className="glass-card p-6 hover:border-yellow-400/60 transition-all cursor-pointer hover:-translate-y-1 duration-200 border-dashed">
              <div className="text-4xl mb-3">💎</div>
              <h3 className="text-lg font-bold text-white mb-2">アップグレード</h3>
              <p className="text-yellow-200/80 text-base">1日20回まで使い放題 ¥1,980/月</p>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
