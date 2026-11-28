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

  const [userRes, usageRes] = await Promise.all([
    supabaseAdmin.from("users").select("subscription_status, trial_ends_at").eq("id", userId).single(),
    supabaseAdmin.from("daily_usage").select("count").eq("user_id", userId).eq("date", today).single(),
  ]);

  const plan = userRes.data?.subscription_status ?? "trial";
  const limit = plan === "active" ? 20 : 5;
  const count = usageRes.data?.count ?? 0;
  const trialEndsAt = userRes.data?.trial_ends_at;
  const isTrialExpired = plan === "trial" && trialEndsAt && new Date(trialEndsAt) < new Date();

  return { plan, limit, count, remaining: Math.max(0, limit - count), isTrialExpired };
}

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) return null;

  await ensureUser(user.id, user.emailAddresses[0]?.emailAddress ?? "");
  const status = await getUserStatus(user.id);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">
          こんにちは、{user.firstName ?? "あなた"} さん 👋
        </h1>
        <p className="text-gray-300 mt-1 text-base">今日も内なる声に耳を傾けましょう</p>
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
          <>
            <div className="flex items-end gap-2 mb-3">
              <span className="text-4xl font-bold text-purple-300">{status.count}</span>
              <span className="text-gray-300 mb-1 text-lg">/ {status.limit} 回</span>
            </div>
            <div className="w-full bg-white/10 rounded-full h-2.5">
              <div
                className="bg-gradient-to-r from-purple-500 to-blue-400 h-2.5 rounded-full transition-all"
                style={{ width: `${Math.min((status.count / status.limit) * 100, 100)}%` }}
              />
            </div>
            <p className="text-base text-gray-300 mt-3">残り {status.remaining} 回</p>
          </>
        )}
      </div>

      {/* Quick actions */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Link href="/dashboard/coaching">
          <div className="glass-card p-6 hover:border-purple-500/60 transition-all cursor-pointer group hover:-translate-y-0.5 duration-200">
            <div className="text-4xl mb-3">💬</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-purple-300 transition-colors">AIコーチング</h3>
            <p className="text-gray-300 text-base">今の気持ちや悩みを話してみましょう</p>
          </div>
        </Link>

        <Link href="/dashboard/horoscope">
          <div className="glass-card p-6 hover:border-purple-500/60 transition-all cursor-pointer group hover:-translate-y-0.5 duration-200">
            <div className="text-4xl mb-3">⭐</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-purple-300 transition-colors">星座占い</h3>
            <p className="text-gray-300 text-base">今日の星からのメッセージを受け取る</p>
          </div>
        </Link>

        <Link href="/dashboard/history">
          <div className="glass-card p-6 hover:border-purple-500/60 transition-all cursor-pointer group hover:-translate-y-0.5 duration-200">
            <div className="text-4xl mb-3">📖</div>
            <h3 className="text-lg font-semibold mb-2 group-hover:text-purple-300 transition-colors">会話履歴</h3>
            <p className="text-gray-300 text-base">過去の気づきを振り返る</p>
          </div>
        </Link>

        {status.plan !== "active" && (
          <Link href="/dashboard/billing">
            <div className="glass-card p-6 hover:border-yellow-500/60 transition-all cursor-pointer group border-dashed hover:-translate-y-0.5 duration-200">
              <div className="text-4xl mb-3">💎</div>
              <h3 className="text-lg font-semibold mb-2 group-hover:text-yellow-300 transition-colors">アップグレード</h3>
              <p className="text-gray-300 text-base">1日20回まで使い放題 ¥1,980/月</p>
            </div>
          </Link>
        )}
      </div>
    </div>
  );
}
