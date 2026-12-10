import { NextResponse } from "next/server";
import { getCachedActivity } from "@/lib/activity/serverCache";

export const revalidate = 86400; // Refresh once per day

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const forceRefresh = searchParams.get("refresh") === "1";
  const payload = await getCachedActivity(forceRefresh);
  return NextResponse.json(payload, {
    headers: {
      "Cache-Control": forceRefresh
        ? "no-store"
        : "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}
