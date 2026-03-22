import Link from "next/link";
import { FileX } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/30 px-4">
      <div className="text-center max-w-md">
        <div className="flex justify-center mb-4">
          <div className="rounded-full bg-muted p-4">
            <FileX className="size-10 text-muted-foreground" aria-hidden="true" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-foreground mb-2">
          페이지를 찾을 수 없습니다
        </h1>
        <p className="text-muted-foreground mb-6">
          요청하신 페이지가 존재하지 않거나 이미 삭제되었습니다.
          <br />
          링크가 올바른지 다시 확인해 주세요.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium shadow-sm hover:bg-accent hover:text-accent-foreground transition-colors"
        >
          홈으로 돌아가기
        </Link>
      </div>
    </div>
  );
}
