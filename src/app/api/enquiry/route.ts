import { NextResponse } from "next/server";
import { validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * POST /api/enquiry — "Request a Call Back".
 *
 * Validates with the same rules as the form, then delivers the lead.
 * Delivery: if ENQUIRY_WEBHOOK_URL is set, the enquiry is POSTed there as
 * JSON (works with Zapier/Make/Google Sheets/CRM webhooks). Without it,
 * development logs the enquiry and succeeds; production refuses with 503
 * rather than pretending a lead was received.
 */
export async function POST(req: Request) {
  let body: Partial<Enquiry>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  if (body.company) return NextResponse.json({ ok: true }); // honeypot

  const errors = validateEnquiry(body);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const enquiry = {
    project: "RR Garden — Mangalam Road, Tiruppur",
    name: body.name!.trim(),
    mobile: body.mobile!.trim(),
    plotSize: body.plotSize,
    message: body.message?.trim() || null,
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("[enquiry] delivery failed", err);
      return NextResponse.json({ ok: false, error: "We couldn't send your request just now." }, { status: 502 });
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[enquiry] (dev, no webhook configured)", enquiry);
    return NextResponse.json({ ok: true, dev: true });
  }

  console.error("[enquiry] ENQUIRY_WEBHOOK_URL is not configured");
  return NextResponse.json(
    { ok: false, error: "Online requests are temporarily unavailable." },
    { status: 503 },
  );
}
