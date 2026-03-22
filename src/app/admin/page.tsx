import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { getAllQuotes } from "@/lib/notion";
import { QuoteTable } from "@/components/quote-table";
import { LogoutButton } from "@/components/logout-button";
import { RefreshButton } from "@/components/refresh-button";
import { FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "견적서 목록",
};

/**
 * 견적서 목록 페이지 (관리자 전용)
 * 비인증 상태에서 접근 시 /login으로 리디렉션됩니다.
 */
export default async function AdminPage() {
  // 관리자 인증 확인 - 비인증 시 로그인 페이지로 리디렉션
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/login");
  }

  let quotes: Awaited<ReturnType<typeof getAllQuotes>> = [];
  try {
    quotes = await getAllQuotes();
  } catch {
    quotes = [];
  }

  return (
    <div className="min-h-screen bg-background">
      {/* 페이지 헤더 */}
      <header className="border-b border-border/60 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* 로고 및 타이틀 */}
            <div className="flex items-center gap-2.5">
              <div
                className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary"
                aria-hidden="true"
              >
                <FileText className="size-4" />
              </div>
              <h1 className="text-sm font-semibold">견적서 뷰어</h1>
              <span
                className="text-muted-foreground/40 text-sm"
                aria-hidden="true"
              >
                /
              </span>
              <span className="text-sm text-muted-foreground">관리자</span>
            </div>

            {/* 로그아웃 버튼 */}
            <LogoutButton />
          </div>
        </div>
      </header>

      {/* 메인 콘텐츠 */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* 페이지 타이틀 및 액션 */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold tracking-tight">견적서 목록</h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              총 {quotes.length}개의 견적서
            </p>
          </div>

          <RefreshButton />
        </div>

        {/* 견적서 테이블 컴포넌트 */}
        <QuoteTable quotes={quotes} />
      </main>
    </div>
  );
}
