import { NextRequest, NextResponse } from "next/server";
import { stripe } from "@/lib/stripe";
import { supabaseAdmin } from "@/lib/supabase";
import Stripe from "stripe";

export const config = { api: { bodyParser: false } };

async function getUserIdFromCustomer(customerId: string): Promise<string | null> {
  const { data } = await supabaseAdmin
    .from("users")
    .select("id")
    .eq("stripe_customer_id", customerId)
    .single();
  return data?.id ?? null;
}

export async function POST(req: NextRequest) {
  const body = await req.text();
  const sig = req.headers.get("stripe-signature")!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  const subscription = event.data.object as Stripe.Subscription;

  switch (event.type) {
    case "customer.subscription.created":
    case "customer.subscription.updated": {
      const customerId = subscription.customer as string;
      const userId = await getUserIdFromCustomer(customerId);
      if (!userId) break;

      const status = subscription.status === "active" ? "active" : "trial";

      await Promise.all([
        supabaseAdmin
          .from("users")
          .update({ subscription_status: status })
          .eq("id", userId),
        supabaseAdmin.from("subscriptions").upsert(
          {
            id: subscription.id,
            user_id: userId,
            stripe_price_id: subscription.items.data[0].price.id,
            status: subscription.status,
          },
          { onConflict: "id" }
        ),
      ]);
      break;
    }

    case "customer.subscription.deleted": {
      const customerId = subscription.customer as string;
      const userId = await getUserIdFromCustomer(customerId);
      if (!userId) break;

      await Promise.all([
        supabaseAdmin
          .from("users")
          .update({ subscription_status: "canceled" })
          .eq("id", userId),
        supabaseAdmin
          .from("subscriptions")
          .update({ status: "canceled", canceled_at: new Date().toISOString() })
          .eq("id", subscription.id),
      ]);
      break;
    }
  }

  return NextResponse.json({ received: true });
}
