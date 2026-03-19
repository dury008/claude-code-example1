import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { QuoteDocument } from "@/components/quote-document";
import { QuoteError } from "@/components/quote-error";
import { Button } from "@/components/ui/button";
import { Download, ArrowLeft } from "lucide-react";
import Link from "next/link";

interface QuotePageProps {
  params: Promise<{ id: string }>;
}

/**
 * 더미 견적서 데이터
 * TODO: Task 010에서 getQuoteById() 실제 Notion API 호출로 교체
 */
const dummyQuote = {
  id: "1",
  project_name: "홈페이지 리뉴얼",
  client_name: "홍길동",
  status: "Sent" as const,
  total_amount: 2800000,
  valid_until: "2026-04-30",
  issued_at: "2026-03-19",
  line_items: [
    {
      description: "기획 및 디자인",
      quantity: 1,
      unit_price: 500000,
      amount: 500000,
    },
    {
      description: "프론트엔드 개발",
      quantity: 1,
      unit_price: 1500000,
      amount: 1500000,
    },
    {
      description: "백엔드 API 연동",
      quantity: 1,
      unit_price: 800000,
      amount: 800000,
    },
  ],
};

/**
 * 견적서 오류 유형
 * TODO: Task 010에서 실제 API 응답 에러 코드로 연동
 */
type ErrorType = "NOT_FOUND" | "EXPIRED" | "UNAVAILABLE" | null;

export async function generateMetadata({
  params,
}: QuotePageProps): Promise<Metadata> {
  const { id } = await params;
  // TODO: Task 010에서 실제 Notion API 데이터로 교체
  if (id !== "1") return { title: "견적서를 찾을 수 없음" };
  return { title: `${dummyQuote.project_name} 견적서` };
}

/**
 * 더미 견적서 유효성 검사
 * TODO: Task 010에서 실제 API 응답 기반 유효성 검사로 교체
 */
function getQuoteError(id: string): ErrorType {
  // 더미: 특정 ID별로 오류 시뮬레이션
  if (id === "not-found") return "NOT_FOUND";
  if (id === "expired") return "EXPIRED";
  if (id === "draft") return "UNAVAILABLE";
  return null;
}

/**
 * 견적서 상세 페이지 (공개 링크)
 * 클라이언트가 공유 링크(/quote/[id])로 접근하여 견적서를 확인합니다.
 * 인증 없이 접근 가능한 공개 페이지입니다.
 */
export default async function QuotePage({ params }: QuotePageProps) {
  const { id } = await params;

  // TODO: Task 010에서 실제 Notion API 데이터 페칭으로 교체
  // const quote = await getQuoteById(id);
  // if (!quote) notFound();

  /* 더미: 404 처리 시뮬레이션 */
  if (id === "404") {
    notFound();
  }

  /* 오류 유형 확인 */
  const errorType = getQuoteError(id);
  if (errorType) {
    return <QuoteError type={errorType} />;
  }

  /* 더미 데이터 사용 (실제에서는 API 응답 데이터 사용) */
  const quote = dummyQuote;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* 상단 네비게이션 바 */}
      <nav
        className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur-sm"
        aria-label="견적서 페이지 네비게이션"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* 뒤로가기 링크 (비어있는 상태) */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="홈으로 돌아가기"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">돌아가기</span>
            </Link>

            {/* PDF 다운로드 버튼 */}
            <Button
              variant="default"
              size="sm"
              aria-label="견적서를 PDF로 다운로드"
              className="gap-1.5"
            >
              {/* TODO: Task 011에서 html2canvas + jsPDF 다운로드 로직 구현 */}
              <Download className="size-4" aria-hidden="true" />
              <span>PDF 다운로드</span>
            </Button>
          </div>
        </div>
      </nav>

      {/* 메인 콘텐츠 */}
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        {/* 안내 배너 */}
        <div className="mb-6 rounded-lg bg-primary/5 border border-primary/10 px-4 py-3 text-sm text-muted-foreground flex items-center gap-2">
          <Download className="size-4 shrink-0 text-primary/60" aria-hidden="true" />
          <span>
            상단의 <strong className="text-foreground">PDF 다운로드</strong> 버튼을 클릭하여 견적서를 저장할 수 있습니다.
          </span>
        </div>

        {/* 견적서 문서 영역 (PDF 캡처 대상) */}
        <QuoteDocument quote={quote} />

        {/* 하단 PDF 다운로드 버튼 (모바일 편의성) */}
        <div className="mt-6 flex justify-center">
          <Button
            variant="outline"
            size="lg"
            aria-label="견적서를 PDF로 다운로드"
            className="gap-2 w-full sm:w-auto"
          >
            {/* TODO: Task 011에서 동일한 다운로드 핸들러 연동 */}
            <Download className="size-4" aria-hidden="true" />
            <span>PDF로 저장하기</span>
          </Button>
        </div>
      </main>

      {/* 페이지 푸터 */}
      <footer className="border-t border-border/40 mt-8 py-6">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-xs text-muted-foreground/60">
            본 견적서는 Notion 견적서 뷰어를 통해 제공됩니다.
          </p>
        </div>
      </footer>
    </div>
  );
}
