import { supabaseAdmin } from "./supabase";

export type UsageType = "coaching" | "horoscope";

export const LIMITS = {
  trial:  { coaching: 5, horoscope: 2 },
  active: { coaching: 20, horoscope: 10 },
} as const;

export async function checkAndIncrementUsage(
  userId: string,
  type: UsageType
): Promise<{
  allowed: boolean;
  remaining: number;
  plan: "trial" | "active";
}> {
  const today = new Date().toISOString().split("T")[0];

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("subscription_status, trial_ends_at")
    .eq("id", userId)
    .single();

  if (!user) {
    return { allowed: false, remaining: 0, plan: "trial" };
  }

  const now = new Date();
  let plan: "trial" | "active" = "trial";

  if (user.subscription_status === "active") {
    plan = "active";
  } else if (
    user.subscription_status === "trial" &&
    new Date(user.trial_ends_at) < now
  ) {
    return { allowed: false, remaining: 0, plan: "trial" };
  }

  const limit = LIMITS[plan][type];

  const { data: usage } = await supabaseAdmin
    .from("daily_usage")
    .select("count")
    .eq("user_id", userId)
    .eq("date", today)
    .eq("type", type)
    .single();

  const currentCount = usage?.count ?? 0;

  if (currentCount >= limit) {
    return { allowed: false, remaining: 0, plan };
  }

  await supabaseAdmin.from("daily_usage").upsert(
    { user_id: userId, date: today, type, count: currentCount + 1 },
    { onConflict: "user_id,date,type" }
  );

  return { allowed: true, remaining: limit - currentCount - 1, plan };
}

export async function getDailyUsage(
  userId: string,
  type: UsageType
): Promise<{
  count: number;
  limit: number;
  plan: "trial" | "active";
}> {
  const today = new Date().toISOString().split("T")[0];

  const { data: user } = await supabaseAdmin
    .from("users")
    .select("subscription_status")
    .eq("id", userId)
    .single();

  const plan = user?.subscription_status === "active" ? "active" : "trial";
  const limit = LIMITS[plan][type];

  const { data: usage } = await supabaseAdmin
    .from("daily_usage")
    .select("count")
    .eq("user_id", userId)
    .eq("date", today)
    .eq("type", type)
    .single();

  return { count: usage?.count ?? 0, limit, plan };
}
