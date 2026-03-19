"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { cn, formatCurrency, formatDate } from "@/lib/utils";
import { Copy, Check, FileText, InboxIcon } from "lucide-react";

/** 견적서 목록 항목 타입 (더미 데이터용, 실제는 QuoteListItem 사용) */
interface QuoteRow {
  id: string;
  project_name: string;
  client_name: string;
  status: "Draft" | "Sent" | "Accepted" | "Rejected";
  total_amount: number;
  valid_until: string;
}

interface QuoteTableProps {
  /** 견적서 목록 데이터 */
  quotes: QuoteRow[];
  className?: string;
}

/**
 * 상태별 Badge 스타일 매핑
 * Draft=회색, Sent=파랑, Accepted=초록, Rejected=빨강
 */
function getStatusBadgeStyle(status: QuoteRow["status"]): string {
  switch (status) {
    case "Draft":
      return "bg-muted text-muted-foreground border-border";
    case "Sent":
      return "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800";
    case "Accepted":
      return "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800";
    case "Rejected":
      return "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800";
  }
}

/** 상태 한국어 표기 */
function getStatusLabel(status: QuoteRow["status"]): string {
  switch (status) {
    case "Draft":
      return "임시저장";
    case "Sent":
      return "발송됨";
    case "Accepted":
      return "수락됨";
    case "Rejected":
      return "거절됨";
  }
}

/** 탭 필터 타입 */
type FilterTab = "전체" | QuoteRow["status"];

/** 탭 목록 */
const TABS: FilterTab[] = ["전체", "Draft", "Sent", "Accepted", "Rejected"];

/**
 * 견적서 행 컴포넌트
 * 각 견적서의 정보 및 링크 복사 버튼을 표시합니다.
 */
function QuoteRow({
  quote,
  onCopyLink,
  copiedId,
}: {
  quote: QuoteRow;
  onCopyLink: (id: string) => void;
  copiedId: string | null;
}) {
  const isCopied = copiedId === quote.id;

  return (
    <tr className="border-b border-border/50 transition-colors hover:bg-muted/30">
      {/* 프로젝트명 */}
      <td className="py-3 px-4">
        <div className="flex items-center gap-2">
          <FileText
            className="size-4 text-muted-foreground shrink-0"
            aria-hidden="true"
          />
          <span className="font-medium text-sm">{quote.project_name}</span>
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
          onClick={() => onCopyLink(quote.id)}
          aria-label={`${quote.project_name} 링크 복사`}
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

/**
 * 빈 상태 컴포넌트
 * 필터링 결과가 없을 때 표시됩니다.
 */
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
              : `'${getStatusLabel(filter as QuoteRow["status"])}' 상태의 견적서가 없습니다.`}
          </p>
        </div>
      </td>
    </tr>
  );
}

/**
 * 모바일용 견적서 카드 컴포넌트
 * 작은 화면에서 테이블 대신 카드 형태로 표시됩니다.
 */
function QuoteCard({
  quote,
  onCopyLink,
  copiedId,
}: {
  quote: QuoteRow;
  onCopyLink: (id: string) => void;
  copiedId: string | null;
}) {
  const isCopied = copiedId === quote.id;

  return (
    <div className="rounded-lg border border-border/60 bg-card p-4 space-y-3">
      {/* 카드 헤더 */}
      <div className="flex items-start justify-between gap-2">
        <div className="space-y-0.5 min-w-0">
          <p className="font-medium text-sm truncate">{quote.project_name}</p>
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
        onClick={() => onCopyLink(quote.id)}
        aria-label={`${quote.project_name} 링크 복사`}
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
 * 상태별 필터 탭과 함께 견적서 목록을 표시합니다.
 * 데스크톱: 테이블 뷰, 모바일: 카드 뷰
 */
export function QuoteTable({ quotes, className }: QuoteTableProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>("전체");
  // TODO: 실제 클립보드 복사 및 토스트 알림 연동 (Task 009)
  const [copiedId, setCopiedId] = useState<string | null>(null);

  /**
   * 링크 복사 핸들러 (더미 처리)
   * TODO: navigator.clipboard.writeText() + sonner 토스트 알림 연동
   */
  const handleCopyLink = (id: string) => {
    // TODO: 실제 공유 URL 생성 로직 구현 필요
    console.log("링크 복사:", id);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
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
                <span>{tab === "전체" ? "전체" : getStatusLabel(tab as QuoteRow["status"])}</span>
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
                    <th
                      scope="col"
                      className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground"
                    >
                      프로젝트명
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground"
                    >
                      클라이언트
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground"
                    >
                      상태
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground"
                    >
                      총액
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 px-4 text-left text-xs font-medium text-muted-foreground"
                    >
                      유효기간
                    </th>
                    <th
                      scope="col"
                      className="py-2.5 px-4 text-right text-xs font-medium text-muted-foreground"
                    >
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
                      : `'${getStatusLabel(tab as QuoteRow["status"])}' 상태의 견적서가 없습니다.`}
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
