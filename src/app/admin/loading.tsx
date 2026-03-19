import { Skeleton } from "@/components/ui/skeleton"

/** 견적서 목록 페이지 스켈레톤 로딩 UI */
export default function AdminLoading() {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-8">
      {/* 헤더 영역 스켈레톤 — 제목 + 로그아웃 버튼 자리 */}
      <div className="mb-8 flex items-center justify-between">
        <div className="space-y-2">
          <Skeleton className="h-8 w-40" />
          <Skeleton className="h-4 w-56" />
        </div>
        <Skeleton className="h-8 w-20 rounded-lg" />
      </div>

      {/* 탭 필터 스켈레톤 — 5개 탭 */}
      <div className="mb-6 flex gap-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <Skeleton key={index} className="h-9 w-20 rounded-md" />
        ))}
      </div>

      {/* 테이블 헤더 스켈레톤 */}
      <div className="mb-2 grid grid-cols-6 gap-4 rounded-lg bg-muted/50 px-4 py-3">
        {["프로젝트명", "클라이언트", "상태", "금액", "유효기간", ""].map(
          (_, index) => (
            <Skeleton key={index} className="h-4 w-full max-w-20" />
          )
        )}
      </div>

      {/* 테이블 행 스켈레톤 6개 */}
      <div className="divide-y divide-border rounded-lg border">
        {Array.from({ length: 6 }).map((_, rowIndex) => (
          <div
            key={rowIndex}
            className="grid grid-cols-6 items-center gap-4 px-4 py-4"
          >
            {/* 프로젝트명 */}
            <Skeleton className="h-4 w-full max-w-36" />
            {/* 클라이언트명 */}
            <Skeleton className="h-4 w-full max-w-24" />
            {/* 상태 뱃지 */}
            <Skeleton className="h-5 w-14 rounded-full" />
            {/* 금액 */}
            <Skeleton className="h-4 w-full max-w-28" />
            {/* 유효기간 */}
            <Skeleton className="h-4 w-full max-w-24" />
            {/* 링크 복사 버튼 */}
            <Skeleton className="ml-auto h-8 w-20 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  )
}
