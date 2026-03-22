"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

export function RefreshButton() {
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = () => {
    setIsRefreshing(true);
    router.refresh();
    setTimeout(() => setIsRefreshing(false), 1000);
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={handleRefresh}
      disabled={isRefreshing}
      aria-label="목록 새로고침"
      className="gap-1.5"
    >
      <RefreshCw
        className={cn("size-4", isRefreshing && "animate-spin")}
        aria-hidden="true"
      />
      <span className="hidden sm:inline">새로고침</span>
    </Button>
  );
}
