import { NextResponse } from "next/server";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const ms = searchParams.get("ms") || "World";
  return NextResponse.json({ message: `Hello, ${ms}!` });
}
