import { NextResponse } from "next/server";

/** Mock endpoint. Structured for future GoHighLevel forwarding via LEADS_WEBHOOK_URL. */
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const lead = {
      type: "sell_car",
      receivedAt: new Date().toISOString(),
      // Non-sensitive only. Never accept SSN/ITIN/license/financial docs here.
      data: {
        name: body.name, phone: body.phone, email: body.email,
        year: body.year, make: body.make, model: body.model,
        mileage: body.mileage, vin: body.vin, condition: body.condition,
        loanStatus: body.loanStatus, preferredContact: body.contact,
      },
    };
    // eslint-disable-next-line no-console
    console.info("[lead] sell_car", lead);
    // Future: if (process.env.LEADS_WEBHOOK_URL) await fetch(process.env.LEADS_WEBHOOK_URL, { method: "POST", body: JSON.stringify(lead) });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }
}
