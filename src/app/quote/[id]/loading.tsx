import { Skeleton } from "@/components/ui/skeleton"

/** 견적서 상세 페이지 스켈레톤 로딩 UI */
export default function QuoteLoading() {
  return (
    <div className="min-h-screen bg-background">
      {/* 상단 네비게이션 바 스켈레톤 */}
      <div className="border-b bg-background">
        <div className="container mx-auto flex max-w-4xl items-center justify-between px-4 py-4">
          <Skeleton className="h-6 w-32" />
          <Skeleton className="h-9 w-36 rounded-lg" />
        </div>
      </div>

      {/* 견적서 문서 영역 스켈레톤 */}
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <div className="rounded-xl border bg-card p-8 shadow-sm">
          {/* 견적서 헤더 — 제목, 클라이언트명, 날짜 정보 */}
          <div className="mb-8 space-y-4">
            <div className="flex items-start justify-between">
              <div className="space-y-2">
                <Skeleton className="h-8 w-64" />
                <Skeleton className="h-5 w-40" />
              </div>
              {/* 발행 정보 우측 영역 */}
              <div className="space-y-2 text-right">
                <Skeleton className="ml-auto h-4 w-32" />
                <Skeleton className="ml-auto h-4 w-28" />
              </div>
            </div>

            {/* 클라이언트 정보 블록 */}
            <div className="mt-4 space-y-1.5">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-5 w-36" />
            </div>
          </div>

          {/* 구분선 */}
          <Skeleton className="mb-8 h-px w-full" />

          {/* 라인 아이템 테이블 헤더 */}
          <div className="mb-3 grid grid-cols-4 gap-4">
            {["항목명", "수량", "단가", "금액"].map((_, index) => (
              <Skeleton key={index} className="h-4 w-full max-w-16" />
            ))}
          </div>

          {/* 라인 아이템 행 3개 */}
          <div className="divide-y divide-border">
            {Array.from({ length: 3 }).map((_, rowIndex) => (
              <div key={rowIndex} className="grid grid-cols-4 gap-4 py-3">
                {/* 항목명 */}
                <Skeleton className="h-4 w-full max-w-40" />
                {/* 수량 */}
                <Skeleton className="h-4 w-8" />
                {/* 단가 */}
                <Skeleton className="h-4 w-full max-w-28" />
                {/* 금액 */}
                <Skeleton className="h-4 w-full max-w-28" />
              </div>
            ))}
          </div>

          {/* 합계 영역 */}
          <div className="mt-6 border-t pt-6">
            <div className="flex items-center justify-end gap-6">
              <Skeleton className="h-5 w-16" />
              <Skeleton className="h-7 w-36" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
