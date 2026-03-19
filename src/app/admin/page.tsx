import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth";
import { QuoteTable } from "@/components/quote-table";
import { Button } from "@/components/ui/button";
import { LogOut, FileText, RefreshCw } from "lucide-react";

export const metadata: Metadata = {
  title: "견적서 목록",
};

/**
 * 더미 견적서 목록 데이터
 * TODO: Task 009에서 getAllQuotes() 실제 API 호출로 교체
 */
const dummyQuotes = [
  {
    id: "1",
    project_name: "홈페이지 리뉴얼",
    client_name: "홍길동",
    status: "Sent" as const,
    total_amount: 2800000,
    valid_until: "2026-04-30",
  },
  {
    id: "2",
    project_name: "모바일 앱 개발",
    client_name: "김영희",
    status: "Draft" as const,
    total_amount: 5000000,
    valid_until: "2026-05-15",
  },
  {
    id: "3",
    project_name: "쇼핑몰 구축",
    client_name: "이철수",
    status: "Accepted" as const,
    total_amount: 8000000,
    valid_until: "2026-03-31",
  },
  {
    id: "4",
    project_name: "ERP 시스템",
    client_name: "박민수",
    status: "Rejected" as const,
    total_amount: 15000000,
    valid_until: "2026-02-28",
  },
];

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

  // TODO: Task 009에서 실제 Notion API 데이터로 교체
  // const quotes = await getAllQuotes();
  const quotes = dummyQuotes;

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
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {}}
              aria-label="로그아웃"
              className="gap-1.5 text-muted-foreground"
            >
              {/* TODO: Task 007에서 POST /api/auth/logout 호출 구현 */}
              <LogOut className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">로그아웃</span>
            </Button>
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

          {/* 새로고침 버튼 (더미) */}
          <Button
            variant="outline"
            size="sm"
            onClick={() => {}}
            aria-label="목록 새로고침"
            className="gap-1.5"
          >
            {/* TODO: Task 009에서 데이터 리페치 로직 구현 */}
            <RefreshCw className="size-4" aria-hidden="true" />
            <span className="hidden sm:inline">새로고침</span>
          </Button>
        </div>

        {/* 견적서 테이블 컴포넌트 */}
        <QuoteTable quotes={quotes} />
      </main>
    </div>
  );
}
