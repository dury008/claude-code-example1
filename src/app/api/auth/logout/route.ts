import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";

/**
 * POST /api/auth/logout
 * 관리자 로그아웃 - 세션 쿠키 삭제
 *
 * 응답:
 * - 200: { success: true }
 */
export async function POST(): Promise<NextResponse> {
  const session = await getSession();
  session.destroy();

  return NextResponse.json({ success: true }, { status: 200 });
}
