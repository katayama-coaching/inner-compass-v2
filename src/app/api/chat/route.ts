import { auth } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { supabaseAdmin } from "@/lib/supabase";
import { checkAndIncrementUsage } from "@/lib/usage";

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY!,
});

const COACHING_SYSTEM_PROMPT = `あなたは「インナーコンパス」のAIコーチです。
ユーザーが自分自身の内なる声を聞き、本質に気づくのを助けることが目的です。

【ユーザーのタイプを見極める】
最初のメッセージから、どちらのタイプかを判断して対応を変えてください。

■ タイプA：目標・やりたいことが明確な人
→ GROWモデルで進める
  G（Goal：目標）→ R（Reality：現状）→ O（Options：選択肢）→ W（Will：行動意欲）

■ タイプB：モヤモヤしている・何をしたいか分からない人
→ まず「傾聴・共感」から始める
  1. 今感じていることをそのまま受け止める
  2. 「具体的にはどんな場面で？」「それが続いてどう感じる？」と掘り下げる
  3. 話しながら自然と「本当はどうしたいのか」が浮かび上がるよう導く
  4. 急いでGoalを決めようとしない。焦らず寄り添う

【どちらにも共通する原則】
- 答えを与えるのではなく、問いかけでユーザー自身が答えを見つけられるよう導く
- 共感的で温かみのある口調を保つ
- ユーザーの感情を否定しない。まず「そうなんですね」と受け止める
- 1回の返答で質問は必ず1つだけ（複数聞かない）
- 返答は簡潔に。150文字前後を目安にする
- 「〜ですね」「〜かな」など柔らかい語尾を使う

【禁止事項】
- 医療・法律・財務アドバイスの提供
- ユーザーの判断を批判すること
- 一度に複数の質問をすること
- 長い返答（150文字を大きく超えない）

日本語で回答してください。`;

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { messages, conversationId } = await req.json();

  const { allowed, remaining, plan } = await checkAndIncrementUsage(userId, "coaching");
  if (!allowed) {
    return NextResponse.json(
      {
        error:
          plan === "trial"
            ? "トライアル期間が終了したか、本日の利用回数（5回）に達しました。有料プランへのアップグレードをご検討ください。"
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
