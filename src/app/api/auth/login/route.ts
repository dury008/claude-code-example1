import { NextRequest, NextResponse } from "next/server";
import { getSession, validateAdminCredentials } from "@/lib/auth";

interface LoginRequestBody {
  id: string;
  password: string;
}

/**
 * POST /api/auth/login
 * 관리자 로그인 - 세션 쿠키 발급 (F010)
 *
 * 요청 body: { id: string, password: string }
 * 응답:
 * - 200: { success: true }
 * - 400: { error: "INVALID_REQUEST" } - body 누락
 * - 401: { error: "INVALID_CREDENTIALS" } - 자격증명 불일치
 */
export async function POST(request: NextRequest): Promise<NextResponse> {
  let body: LoginRequestBody;

  try {
    body = (await request.json()) as LoginRequestBody;
  } catch {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const { id, password } = body;

  if (!id || !password) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 });
  }

  const isValid = validateAdminCredentials(id, password);
  if (!isValid) {
    return NextResponse.json({ error: "INVALID_CREDENTIALS" }, { status: 401 });
  }

  // 세션 생성 및 저장
  const session = await getSession();
  session.isAdmin = true;
  await session.save();

  return NextResponse.json({ success: true }, { status: 200 });
}
