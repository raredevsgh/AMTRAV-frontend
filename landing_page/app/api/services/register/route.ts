import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json({ error: "Product registration is not available before product launch." }, { status: 503 });
}
