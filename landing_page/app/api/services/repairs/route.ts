import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "Repair requests will be available after service terms and locations are confirmed." }, { status: 503 });
}
