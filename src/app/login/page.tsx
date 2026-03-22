import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "관리자 로그인",
};

/**
 * 관리자 로그인 페이지
 * 이미 로그인된 상태에서 접근 시 /admin으로 리디렉션됩니다.
 */
export default async function LoginPage() {
  const session = await getSession();
  if (session.isAdmin) {
    redirect("/admin");
  }
  return (
    /* 전체 화면 중앙 정렬 레이아웃 */
    <main className="min-h-screen flex items-center justify-center bg-background px-4 py-12">
      <div className="w-full max-w-sm">
        {/* 서비스 로고 및 타이틀 영역 */}
        <div className="mb-6 text-center">
          <div
            className="inline-flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-3"
            aria-hidden="true"
          >
            {/* 견적서 아이콘 */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold tracking-tight">견적서 뷰어</h1>
          <p className="text-sm text-muted-foreground mt-1">
            관리자 전용 페이지
          </p>
        </div>

        {/* 로그인 폼 컴포넌트 */}
        <LoginForm />
      </div>
    </main>
  );
}
