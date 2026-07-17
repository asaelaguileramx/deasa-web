import { NextResponse } from "next/server";
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const lead = { type: "test_drive", receivedAt: new Date().toISOString(), data: { name: body.name, phone: body.phone, stock: body.stock } };
    // eslint-disable-next-line no-console
    console.info("[lead] test_drive", lead);
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }
}
