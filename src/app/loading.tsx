import { Loader2 } from "lucide-react"

/** 전역 로딩 UI — Next.js 자동 로딩 컨벤션 파일 */
export default function Loading() {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-background"
      role="status"
      aria-busy="true"
      aria-label="페이지를 불러오는 중입니다"
    >
      {/* 중앙 스피너 */}
      <div className="flex flex-col items-center gap-3">
        <Loader2
          className="size-10 animate-spin text-muted-foreground"
          aria-hidden="true"
        />
        <p className="text-sm text-muted-foreground">불러오는 중...</p>
      </div>
    </div>
  )
}
