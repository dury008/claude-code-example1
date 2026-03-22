import { NextRequest, NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllQuotes } from "@/lib/notion";

/**
 * GET /api/admin/quotes
 * 전체 견적서 목록 조회 (관리자 전용 - F011)
 *
 * 응답:
 * - 200: QuoteListItem[] (share_url, memo 포함)
 * - 401: { error: "UNAUTHORIZED" } - 미인증
 */
export async function GET(_request: NextRequest): Promise<NextResponse> {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ error: "UNAUTHORIZED" }, { status: 401 });
  }

  try {
    const quotes = await getAllQuotes();
    return NextResponse.json(quotes, { status: 200 });
  } catch {
    return NextResponse.json({ error: "INTERNAL_ERROR" }, { status: 500 });
  }
}
