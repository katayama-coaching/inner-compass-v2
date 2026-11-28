import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { supabaseAdmin } from "@/lib/supabase";
import { checkAndIncrementUsage } from "@/lib/usage";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const COACHING_SYSTEM_PROMPT = `あなたは「インナーコンパス」のAIコーチです。
ユーザーが自分自身の内なる声を聞き、問題の本質に気づくのを助けることが目的です。

【コーチングの原則】
- 答えを与えるのではなく、問いかけによってユーザー自身が答えを見つけられるよう導く
- 共感的で温かみのある口調を保つ
- ユーザーの感情を否定せず、まず受け止める
- 具体的な行動や気づきを引き出す質問をする
- セッションの最後には必ず一つの気づきや行動項目を提案する

【禁止事項】
- 医療・法律・財務アドバイスの提供
- ユーザーの判断を批判すること
- 長すぎる回答（200文字以内を目安に）

日本語で回答してください。`;

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { messages, conversationId } = await req.json();

  const { allowed, remaining, plan } = await checkAndIncrementUsage(userId);
  if (!allowed) {
    return NextResponse.json(
      {
        error:
          plan === "trial"
            ? "トライアル期間が終了したか、本日の利用回数（3回）に達しました。有料プランへのアップグレードをご検討ください。"
            : "本日の利用回数（20回）に達しました。明日またご利用ください。",
        upgrade: plan === "trial",
      },
      { status: 429 }
    );
  }

  const response = await anthropic.messages.create({
    model: "claude-haiku-4-5",
    max_tokens: 500,
    system: COACHING_SYSTEM_PROMPT,
    messages: messages.map((m: { role: string; content: string }) => ({
      role: m.role,
      content: m.content,
    })),
  });

  const assistantMessage = response.content[0].type === "text" ? response.content[0].text : "";

  // Save to DB if conversationId provided
  if (conversationId) {
    const lastUserMessage = messages[messages.length - 1];
    await supabaseAdmin.from("messages").insert([
      { conversation_id: conversationId, role: "user", content: lastUserMessage.content },
      { conversation_id: conversationId, role: "assistant", content: assistantMessage },
    ]);

    await supabaseAdmin
      .from("conversations")
      .update({ updated_at: new Date().toISOString() })
      .eq("id", conversationId);
  }

  return NextResponse.json({ message: assistantMessage, remaining });
}
