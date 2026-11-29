import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { supabaseAdmin } from "@/lib/supabase";
import { checkAndIncrementUsage } from "@/lib/usage";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const ZODIAC_SIGNS: Record<string, string> = {
  aries: "牡羊座",
  taurus: "牡牛座",
  gemini: "双子座",
  cancer: "蟹座",
  leo: "獅子座",
  virgo: "乙女座",
  libra: "天秤座",
  scorpio: "蠍座",
  sagittarius: "射手座",
  capricorn: "山羊座",
  aquarius: "水瓶座",
  pisces: "魚座",
};

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { sign, question } = await req.json();

  if (!sign || !ZODIAC_SIGNS[sign]) {
    return NextResponse.json({ error: "Invalid zodiac sign" }, { status: 400 });
  }

  const { allowed, remaining, plan } = await checkAndIncrementUsage(userId, "horoscope");
  if (!allowed) {
    return NextResponse.json(
      {
        error:
          plan === "trial"
            ? "本日の星座占い回数（2回）に達しました。有料プランへのアップグレードをご検討ください。"
            : "本日の星座占い回数（20回）に達しました。明日またご利用ください。",
        upgrade: plan === "trial",
      },
      { status: 429 }
    );
  }

  const today = new Date().toLocaleDateString("ja-JP", {
    year: "numeric",
    month: "long",
    day: "numeric",
    weekday: "long",
  });

  const prompt = question
    ? `${ZODIAC_SIGNS[sign]}の${today}の占いを、以下の質問を中心に行ってください：\n「${question}」\n\n占い結果を200文字以内で、温かみのある言葉で伝えてください。最後にラッキーカラーとラッキーアイテムを一つずつ添えてください。`
    : `${ZODIAC_SIGNS[sign]}の${today}の占いを行ってください。\n\n恋愛・仕事・健康の3つの観点から、今日一日のメッセージを200文字以内で伝えてください。最後にラッキーカラーとラッキーアイテムを一つずつ添えてください。`;

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 400,
    messages: [{ role: "user", content: prompt }],
  });

  const content = response.content[0].type === "text" ? response.content[0].text : "";

  // Save to conversation history
  const { data: conv } = await supabaseAdmin
    .from("conversations")
    .insert({
      user_id: userId,
      type: "horoscope",
      title: `${ZODIAC_SIGNS[sign]} ${today}`,
    })
    .select()
    .single();

  if (conv) {
    await supabaseAdmin.from("messages").insert([
      { conversation_id: conv.id, role: "user", content: prompt },
      { conversation_id: conv.id, role: "assistant", content },
    ]);
  }

  return NextResponse.json({ content, sign: ZODIAC_SIGNS[sign], remaining });
}
