import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getQuoteById } from "@/lib/notion";
import { QuoteDocument } from "@/components/quote-document";
import { QuoteError } from "@/components/quote-error";
import { Download, ArrowLeft } from "lucide-react";
import { PdfDownloadButton } from "@/components/pdf-download-button";
import Link from "next/link";

interface QuotePageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: QuotePageProps): Promise<Metadata> {
  const { id } = await params;
  const quote = await getQuoteById(id);
  if (!quote) return { title: "견적서를 찾을 수 없음" };
  return {
    title: `${quote.quote_number} 견적서`,
    description: `${quote.client_name}에게 발송된 견적서입니다. 유효기간: ${quote.valid_until}`,
    openGraph: {
      title: `${quote.quote_number} 견적서`,
      description: `${quote.client_name} 견적서`,
    },
  };
}

/**
 * 견적서 상세 페이지 (공개 링크)
 * 클라이언트가 공유 링크(/quote/[id])로 접근하여 견적서를 확인합니다.
 */
export default async function QuotePage({ params }: QuotePageProps) {
  const { id } = await params;

  const quote = await getQuoteById(id);

  if (!quote) {
    notFound();
  }

  // 대기 상태: 아직 발송되지 않은 견적서
  if (quote.status === "대기") {
    return <QuoteError type="UNAVAILABLE" />;
  }

  // 유효기간 만료 확인 (valid_until 날짜의 23:59:59까지 유효)
  if (quote.valid_until) {
    const expiry = new Date(quote.valid_until);
    expiry.setHours(23, 59, 59, 999);
    if (expiry < new Date()) {
      return <QuoteError type="EXPIRED" />;
    }
  }

  // QuoteDocument는 project_name 필드를 사용하므로 quote_number로 매핑
  const quoteDoc = { ...quote, project_name: quote.quote_number };

  return (
    <div className="min-h-screen bg-muted/30">
      {/* 상단 네비게이션 바 */}
      <nav
        className="sticky top-0 z-10 border-b border-border/60 bg-background/80 backdrop-blur-sm"
        aria-label="견적서 페이지 네비게이션"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-14">
            {/* 뒤로가기 링크 */}
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
              aria-label="홈으로 돌아가기"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">돌아가기</span>
            </Link>

            {/* PDF 다운로드 버튼 */}
            <PdfDownloadButton
              quoteNumber={quote.quote_number}
              clientName={quote.client_name}
              variant="default"
              size="sm"
              className="gap-1.5"
              label="PDF 다운로드"
            />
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
        <QuoteDocument quote={quoteDoc} />

        {/* 하단 PDF 다운로드 버튼 (모바일 편의성) */}
        <div className="mt-6 flex justify-center">
          <PdfDownloadButton
            quoteNumber={quote.quote_number}
            clientName={quote.client_name}
            variant="outline"
            size="lg"
            className="gap-2 w-full sm:w-auto"
            label="PDF로 저장하기"
          />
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
