import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase";

export async function POST() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data } = await supabaseAdmin.from("users").select("id").eq("id", userId).single();

  if (!data) {
    const { error } = await supabaseAdmin.from("users").insert({
      id: userId,
      email: "",
      subscription_status: "trial",
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }
  }

  return NextResponse.json({ ok: true });
}

export async function GET() {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const today = new Date().toISOString().split("T")[0];
  const [userRes, usageRes] = await Promise.all([
    supabaseAdmin.from("users").select("subscription_status, trial_ends_at").eq("id", userId).single(),
    supabaseAdmin.from("daily_usage").select("count").eq("user_id", userId).eq("date", today).single(),
  ]);

  const plan = userRes.data?.subscription_status ?? "trial";
  const limit = plan === "active" ? 20 : 3;
  const count = usageRes.data?.count ?? 0;

  return NextResponse.json({ plan, limit, count, remaining: Math.max(0, limit - count) });
}
