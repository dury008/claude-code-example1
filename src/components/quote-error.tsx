import { cn } from "@/lib/utils";
import { AlertTriangle, Clock, FileX, Lock } from "lucide-react";

/** 오류 유형 */
type QuoteErrorType = "NOT_FOUND" | "EXPIRED" | "UNAVAILABLE";

interface QuoteErrorProps {
  type: QuoteErrorType;
  className?: string;
}

/**
 * 오류 유형별 설정
 * 아이콘, 제목, 설명, 안내 문구를 정의합니다.
 */
const ERROR_CONFIG: Record<
  QuoteErrorType,
  {
    icon: React.ReactNode;
    title: string;
    description: string;
    hint: string;
    bgColor: string;
    iconColor: string;
  }
> = {
  NOT_FOUND: {
    icon: <FileX className="size-10" aria-hidden="true" />,
    title: "견적서를 찾을 수 없습니다",
    description:
      "요청하신 견적서가 존재하지 않거나 삭제되었습니다.",
    hint: "견적서 링크를 다시 확인하거나 담당자에게 문의해 주세요.",
    bgColor: "bg-gray-50 dark:bg-gray-900/20",
    iconColor: "text-gray-400 dark:text-gray-500",
  },
  EXPIRED: {
    icon: <Clock className="size-10" aria-hidden="true" />,
    title: "견적서 유효기간이 만료되었습니다",
    description:
      "이 견적서의 유효기간이 지났습니다. 새로운 견적서를 요청해 주세요.",
    hint: "담당자에게 연락하여 유효기간 연장 또는 새 견적서를 요청해 주세요.",
    bgColor: "bg-amber-50 dark:bg-amber-900/10",
    iconColor: "text-amber-400 dark:text-amber-500",
  },
  UNAVAILABLE: {
    icon: <Lock className="size-10" aria-hidden="true" />,
    title: "현재 접근할 수 없는 견적서입니다",
    description:
      "이 견적서는 아직 준비 중이거나 접근이 제한되어 있습니다.",
    hint: "담당자가 견적서를 발송하면 링크를 통해 확인하실 수 있습니다.",
    bgColor: "bg-blue-50 dark:bg-blue-900/10",
    iconColor: "text-blue-400 dark:text-blue-500",
  },
};

/**
 * 견적서 오류 안내 컴포넌트
 * 오류 유형별로 적절한 안내 메시지와 문의 유도 문구를 표시합니다.
 */
export function QuoteError({ type, className }: QuoteErrorProps) {
  const config = ERROR_CONFIG[type];

  return (
    <div
      className={cn("min-h-screen flex items-center justify-center px-4 py-12 bg-background", className)}
      role="main"
    >
      <div className="w-full max-w-md text-center space-y-6">
        {/* 오류 아이콘 */}
        <div
          className={cn(
            "inline-flex size-20 items-center justify-center rounded-2xl mx-auto",
            config.bgColor,
            config.iconColor
          )}
          aria-hidden="true"
        >
          {config.icon}
        </div>

        {/* 오류 텍스트 */}
        <div className="space-y-2">
          <h1 className="text-xl font-bold text-foreground">
            {config.title}
          </h1>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {config.description}
          </p>
        </div>

        {/* 구분선 */}
        <div className="border-t border-border/40" role="separator" />

        {/* 담당자 문의 안내 */}
        <div className="space-y-3">
          <div className="flex items-start gap-2 rounded-lg bg-muted/50 px-4 py-3 text-left">
            <AlertTriangle
              className="size-4 text-muted-foreground shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="text-sm text-muted-foreground leading-relaxed">
              {config.hint}
            </p>
          </div>
        </div>

        {/* 오류 코드 (참조용) */}
        <p className="text-xs text-muted-foreground/50">
          오류 코드: {type}
        </p>
      </div>
    </div>
  );
}
