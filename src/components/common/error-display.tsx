import { AlertCircle, AlertTriangle, XCircle } from "lucide-react"
import { cn } from "@/lib/utils"

/** 에러 표시 컴포넌트 props 타입 */
interface ErrorDisplayProps {
  title: string
  message: string
  /** 에러 variant — default: 일반 오류, warning: 경고, destructive: 심각한 오류 */
  variant?: "default" | "warning" | "destructive"
  className?: string
}

/** variant별 아이콘 및 색상 설정 */
const variantConfig = {
  default: {
    Icon: AlertCircle,
    iconClass: "text-muted-foreground",
    titleClass: "text-foreground",
    borderClass: "border-border",
    bgClass: "bg-card",
  },
  warning: {
    Icon: AlertTriangle,
    iconClass: "text-amber-500",
    titleClass: "text-amber-700 dark:text-amber-400",
    borderClass: "border-amber-200 dark:border-amber-800",
    bgClass: "bg-amber-50 dark:bg-amber-950/30",
  },
  destructive: {
    Icon: XCircle,
    iconClass: "text-destructive",
    titleClass: "text-destructive",
    borderClass: "border-destructive/20",
    bgClass: "bg-destructive/5",
  },
} as const

/**
 * 공통 에러 UI 컴포넌트
 * variant에 따라 적절한 아이콘과 색상이 적용되는 카드 형태의 에러 표시 컴포넌트
 */
export function ErrorDisplay({
  title,
  message,
  variant = "default",
  className,
}: ErrorDisplayProps) {
  const { Icon, iconClass, titleClass, borderClass, bgClass } =
    variantConfig[variant]

  return (
    <div className="flex min-h-[40vh] items-center justify-center px-4">
      <div
        className={cn(
          "w-full max-w-md rounded-xl border p-8 text-center shadow-sm",
          borderClass,
          bgClass,
          className
        )}
        role="alert"
        aria-live="polite"
      >
        {/* 에러 아이콘 */}
        <div className="mb-4 flex justify-center">
          <Icon
            className={cn("size-12", iconClass)}
            aria-hidden="true"
          />
        </div>

        {/* 에러 제목 */}
        <h2 className={cn("mb-2 text-xl font-semibold", titleClass)}>
          {title}
        </h2>

        {/* 에러 메시지 */}
        <p className="text-sm leading-relaxed text-muted-foreground">
          {message}
        </p>
      </div>
    </div>
  )
}
