import { NextRequest, NextResponse } from "next/server";
import { createHmac } from "crypto";
import { getServiceClient } from "@/lib/supabase";

export async function POST(req: NextRequest) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-signature");
  const secret = process.env.LEMONSQUEEZY_WEBHOOK_SECRET!;

  const hmac = createHmac("sha256", secret);
  hmac.update(rawBody);
  const digest = hmac.digest("hex");

  if (digest !== signature) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody);
  const eventName = payload.meta?.event_name;

  if (eventName === "order_created") {
    const customData = payload.meta?.custom_data;
    const analysisId = customData?.analysis_id;
    const orderId = String(payload.data?.id);

    if (analysisId) {
      const db = getServiceClient();
      await db
        .from("analyses")
        .update({ is_paid: true, payment_id: orderId })
        .eq("id", analysisId);
    }
  }

  return NextResponse.json({ received: true });
}
