import { NextResponse } from "next/server";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const lead = {
      type: "trade_in", receivedAt: new Date().toISOString(),
      data: { name: body.name, phone: body.phone, year: body.year, make: body.make, model: body.model, mileage: body.mileage, interestedVehicle: body.interested, preferredContact: body.contact },
    };
    // eslint-disable-next-line no-console
    console.info("[lead] trade_in", lead);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }
}
