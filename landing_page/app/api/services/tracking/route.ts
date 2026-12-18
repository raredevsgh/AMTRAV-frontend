import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "Order tracking will be available after product orders open." }, { status: 503 });
}
