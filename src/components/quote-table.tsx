"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { Copy, Check, FileText, InboxIcon } from "lucide-react";
import type { QuoteListItem, QuoteStatus } from "@/types/quote";

interface QuoteTableProps {
  quotes: QuoteListItem[];
  className?: string;
}

/** 상태별 Badge 스타일 매핑 */
function getStatusBadgeStyle(status: QuoteStatus): string {
  switch (status) {
    case "대기":
      return "bg-muted text-muted-foreground border-border";
    case "승인":
      return "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800";
    case "거절":
      return "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
  }
}

/** 상태 표시 레이블 */
function getStatusLabel(status: QuoteStatus): string {
  switch (status) {
    case "대기":
      return "대기";
    case "승인":
      return "승인";
    case "거절":
      return "거절";
  }
}

/** 탭 필터 타입 */
type FilterTab = "전체" | QuoteStatus;

/** 탭 목록 */
const TABS: FilterTab[] = ["전체", "대기", "승인", "거절"];

/**
 * 견적서 행 컴포넌트
 */
function QuoteRow({
  quote,
  onCopyLink,
  copiedId,
}: {
  quote: QuoteListItem;
  onCopyLink: (id: string, shareUrl: string) => void;
  copiedId: string | null;
}) {
  const isCopied = copiedId === quote.id;

  return (
    <tr className="border-b border-border/50 transition-colors hover:bg-muted/30">
      {/* 견적서 번호 */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <FileText
            className="size-4 text-muted-foreground shrink-0"
            aria-hidden="true"
          />
          <span className="font-medium text-sm">{quote.quote_number}</span>
        </div>
      </td>

      {/* 클라이언트명 */}
      <td className="py-3 px-4 text-sm text-muted-foreground">
        {quote.client_name}
      </td>

      {/* 상태 Badge */}
      <td className="py-3 px-4">
        <Badge
          className={cn(
            "border text-xs font-medium",
            getStatusBadgeStyle(quote.status)
          )}
        >
          {getStatusLabel(quote.status)}
        </Badge>
      </td>

      {/* 총액 */}
      <td className="py-3 px-4 text-sm font-medium tabular-nums">
        {formatCurrency(quote.total_amount)}
      </td>

      {/* 유효기간 */}
      <td className="py-3 px-4 text-sm text-muted-foreground">
        {formatDate(quote.valid_until)}
      </td>

      {/* 링크 복사 버튼 */}
      <td className="py-3 px-4 text-right">
        <Button
          variant="outline"
          size="sm"
          onClick={() => onCopyLink(quote.id, quote.share_url)}
          aria-label={`${quote.quote_number} 링크 복사`}
          className="gap-1.5"
        >
          {isCopied ? (
            <>
              <Check className="size-3.5 text-green-500" aria-hidden="true" />
              <span className="text-green-600 dark:text-green-400">복사됨</span>
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              <span>링크 복사</span>
            </>
          )}
        </Button>
      </td>
    </tr>
  );
}

/** 빈 상태 컴포넌트 */
function EmptyState({ filter }: { filter: FilterTab }) {
  return (
    <tr>
      <td colSpan={6}>
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <InboxIcon
            className="size-12 text-muted-foreground/40 mb-3"
            aria-hidden="true"
          />
          <p className="text-sm font-medium text-muted-foreground">
            {filter === "전체"
              ? "등록된 견적서가 없습니다."
              : `'${getStatusLabel(filter as QuoteStatus)}' 상태의 견적서가 없습니다.`}
          </p>
        </div>
      </td>
    </tr>
  );
}

/** 모바일용 견적서 카드 컴포넌트 */
function QuoteCard({
  quote,
  onCopyLink,
  copiedId,
}: {
  quote: QuoteListItem;
  onCopyLink: (id: string, shareUrl: string) => void;
  copiedId: string | null;
}) {
  const isCopied = copiedId === quote.id;

  return (
    <div className="rounded-lg border border-border/60 bg-card p-4 space-y-3">
      {/* 카드 헤더 */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <p className="font-medium text-sm truncate">{quote.quote_number}</p>
          <p className="text-xs text-muted-foreground">{quote.client_name}</p>
        </div>
        <Badge
          className={cn(
            "border text-xs font-medium shrink-0",
            getStatusBadgeStyle(quote.status)
          )}
        >
          {getStatusLabel(quote.status)}
        </Badge>
      </div>

      {/* 카드 정보 */}
      <div className="flex items-center justify-between text-sm">
        <span className="font-semibold tabular-nums">
          {formatCurrency(quote.total_amount)}
        </span>
        <span className="text-xs text-muted-foreground">
          유효기간: {formatDate(quote.valid_until)}
        </span>
      </div>

      {/* 링크 복사 버튼 */}
      <Button
        variant="outline"
        size="sm"
        onClick={() => onCopyLink(quote.id, quote.share_url)}
        aria-label={`${quote.quote_number} 링크 복사`}
        className="w-full gap-1.5"
      >
        {isCopied ? (
          <>
            <Check className="size-3.5 text-green-500" aria-hidden="true" />
            <span className="text-green-600 dark:text-green-400">복사됨</span>
          </>
        ) : (
          <>
            <Copy className="size-3.5" aria-hidden="true" />
            <span>링크 복사</span>
          </>
        )}
      </Button>
    </div>
  );
}

/**
 * 견적서 목록 테이블 컴포넌트
 */
export function QuoteTable({ quotes, className }: QuoteTableProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("전체");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyLink = async (id: string, shareUrl: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
      } else {
        // 클립보드 API 미지원 환경 폴백
        const el = document.createElement("textarea");
        el.value = shareUrl;
        el.style.position = "fixed";
        el.style.left = "-9999px";
        document.body.appendChild(el);
        el.focus();
        el.select();
        document.execCommand("copy");
        document.body.removeChild(el);
      }
      toast.success("링크가 복사되었습니다");
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      toast.error("클립보드 복사에 실패했습니다");
    }
  };

  /** 활성 탭에 따른 필터링 */
  const filteredQuotes =
    activeTab === "전체"
      ? quotes
      : quotes.filter((q) => q.status === activeTab);

  return (
    <div className={cn("space-y-4", className)}>
      {/* 상태별 필터 탭 */}
      <Tabs
        value={activeTab}
        onValueChange={(val) => setActiveTab(val as FilterTab)}
      >
        <TabsList className="w-full sm:w-auto">
          {TABS.map((tab) => {
            const count =
              tab === "전체"
                ? quotes.length
                : quotes.filter((q) => q.status === tab).length;
            return (
              <TabsTrigger key={tab} value={tab} className="gap-1.5">
                <span>{tab === "전체" ? "전체" : getStatusLabel(tab as QuoteStatus)}</span>
                <span className="text-xs opacity-60">({count})</span>
              </TabsTrigger>
            );
          })}
        </TabsList>

        {TABS.map((tab) => (
          <TabsContent key={tab} value={tab}>
            {/* 데스크톱: 테이블 뷰 */}
            <div className="hidden md:block rounded-xl border border-border/60 overflow-hidden">
              <table className="w-full" aria-label="견적서 목록">
                <thead>
                  <tr className="border-b border-border/60 bg-muted/30">
                    <th scope="col" className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground">
                      견적서 번호
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground">
                      클라이언트
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground">
                      상태
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground">
                      총액
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground">
                      유효기간
                    </th>
                    <th scope="col" className="py-2.5 px-4 text-right text-xs font-medium text-muted-foreground">
                      액션
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredQuotes.length === 0 ? (
                    <EmptyState filter={tab} />
                  ) : (
                    filteredQuotes.map((quote) => (
                      <QuoteRow
                        key={quote.id}
                        quote={quote}
                        onCopyLink={handleCopyLink}
                        copiedId={copiedId}
                      />
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* 모바일: 카드 뷰 */}
            <div className="grid gap-3 md:hidden">
              {filteredQuotes.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <InboxIcon
                    className="size-12 text-muted-foreground/40 mb-3"
                    aria-hidden="true"
                  />
                  <p className="text-sm font-medium text-muted-foreground">
                    {tab === "전체"
                      ? "등록된 견적서가 없습니다."
                      : `'${getStatusLabel(tab as QuoteStatus)}' 상태의 견적서가 없습니다.`}
                  </p>
                </div>
              ) : (
                filteredQuotes.map((quote) => (
                  <QuoteCard
                    key={quote.id}
                    quote={quote}
                    onCopyLink={handleCopyLink}
                    copiedId={copiedId}
                  />
                ))
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}
