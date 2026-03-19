import { cn } from "@/lib/utils"

/** 스켈레톤 로딩 컴포넌트 — 콘텐츠가 로드되기 전 자리 표시자 */
function Skeleton({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

export { Skeleton }
