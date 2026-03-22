"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Loader2, LogIn, AlertCircle } from "lucide-react";

interface LoginFormProps {
  className?: string;
}

/**
 * 관리자 로그인 폼 컴포넌트
 * ID/PW 입력 및 로그인 버튼, 에러 메시지 표시를 담당합니다.
 */
export function LoginForm({ className }: LoginFormProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const id = formData.get("id") as string;
    const password = formData.get("password") as string;

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, password }),
      });

      if (response.ok) {
        router.push("/admin");
      } else if (response.status === 401) {
        setError("아이디 또는 비밀번호가 올바르지 않습니다.");
      } else {
        setError("로그인 중 오류가 발생했습니다.");
      }
    } catch {
      setError("로그인 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className={cn("w-full", className)}>
      <CardHeader>
        <CardTitle className="text-xl text-center">관리자 로그인</CardTitle>
        <CardDescription className="text-center">
          견적서 관리 페이지에 접근하려면 로그인이 필요합니다.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          {/* 에러 메시지 영역 */}
          {error && (
            <div
              role="alert"
              aria-live="polite"
              className="flex items-center gap-2 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
            >
              <AlertCircle className="size-4 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </div>
          )}

          {/* 아이디 입력 필드 */}
          <div className="space-y-1.5">
            <Label htmlFor="id">아이디</Label>
            <Input
              id="id"
              name="id"
              type="text"
              placeholder="관리자 아이디를 입력하세요"
              autoComplete="username"
              autoFocus
              required
              disabled={isLoading}
              aria-required="true"
            />
          </div>

          {/* 비밀번호 입력 필드 */}
          <div className="space-y-1.5">
            <Label htmlFor="password">비밀번호</Label>
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="비밀번호를 입력하세요"
              autoComplete="current-password"
              required
              disabled={isLoading}
              aria-required="true"
            />
          </div>

          {/* 로그인 버튼 */}
          <Button
            type="submit"
            className="w-full"
            size="lg"
            disabled={isLoading}
            aria-busy={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                <span>로그인 중...</span>
              </>
            ) : (
              <>
                <LogIn className="size-4" aria-hidden="true" />
                <span>로그인</span>
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
