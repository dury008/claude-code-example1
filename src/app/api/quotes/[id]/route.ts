import { NextRequest, NextResponse } from "next/server";
import { getQuoteById } from "@/lib/notion";
import type { QuoteErrorResponse } from "@/types/quote";

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/quotes/[id]
 * 특정 견적서 조회 (공개 API - 인증 불필요)
 *
 * 응답:
 * - 200: Quote 객체
 * - 404: { error: "NOT_FOUND" }
 * - 410: { error: "EXPIRED" }
 */
export async function GET(
  _request: NextRequest,
  { params }: RouteContext
): Promise<NextResponse<object | QuoteErrorResponse>> {
  const { id } = await params;

  // TODO: id 형식 유효성 검사 (Notion 페이지 ID 형식)

  const quote = await getQuoteById(id);

  if (!quote) {
    return NextResponse.json<QuoteErrorResponse>({ error: "NOT_FOUND" }, { status: 404 });
  }

  // 대기 상태 접근 불가 확인
  if (quote.status === "대기") {
    return NextResponse.json<QuoteErrorResponse>({ error: "UNAVAILABLE" }, { status: 403 });
  }

  // 유효기간 만료 확인
  if (quote.valid_until) {
    const expiry = new Date(quote.valid_until);
    expiry.setHours(23, 59, 59, 999);
    if (expiry < new Date()) {
      return NextResponse.json<QuoteErrorResponse>({ error: "EXPIRED" }, { status: 410 });
    }
  }

  return NextResponse.json(quote, { status: 200 });
}
