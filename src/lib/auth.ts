import { getIronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";

export interface SessionData {
  isAdmin: boolean;
}

// TODO: SESSION_SECRET이 32자 미만이면 iron-session이 오류를 던짐 - 배포 전 확인 필수
const sessionOptions: SessionOptions = {
  cookieName: "quote-viewer-session",
  password: process.env.SESSION_SECRET ?? "fallback-secret-change-in-production",
  cookieOptions: {
    secure: process.env.NODE_ENV === "production",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24, // 24시간
  },
};

/** 현재 요청의 세션을 가져옵니다. */
export async function getSession() {
  const cookieStore = await cookies();
  return getIronSession<SessionData>(cookieStore, sessionOptions);
}

/**
 * 관리자 로그인 자격증명을 검증합니다.
 * 환경변수 ADMIN_ID, ADMIN_PASSWORD와 비교합니다.
 */
export function validateAdminCredentials(id: string, password: string): boolean {
  const adminId = process.env.ADMIN_ID;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminId || !adminPassword) {
    // TODO: 환경변수 미설정 시 경고 로그
    return false;
  }

  return id === adminId && password === adminPassword;
}

/**
 * 현재 세션이 관리자 인증된 상태인지 확인합니다.
 */
export async function isAdminAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session.isAdmin === true;
}
