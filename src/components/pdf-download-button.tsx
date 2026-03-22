"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";

interface PdfDownloadButtonProps {
  quoteNumber: string;
  clientName: string;
  variant?: "default" | "outline" | "ghost" | "secondary" | "destructive" | "link";
  size?: "default" | "sm" | "lg" | "icon";
  className?: string;
  label?: string;
}

/** Canvas 2D를 이용해 oklch/lab 등 모든 CSS 색상을 rgba() 문자열로 변환 */
function toRgba(color: string): string {
  if (!color || color === "transparent" || color === "rgba(0, 0, 0, 0)") return "transparent";
  const cvs = document.createElement("canvas");
  cvs.width = cvs.height = 1;
  const ctx = cvs.getContext("2d");
  if (!ctx) return color;
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
  return `rgba(${r},${g},${b},${(a / 255).toFixed(3)})`;
}

const COLOR_PROPS = [
  "color",
  "backgroundColor",
  "borderTopColor",
  "borderRightColor",
  "borderBottomColor",
  "borderLeftColor",
] as const;

const LAYOUT_PROPS = [
  "display", "position", "width", "height",
  "padding", "paddingTop", "paddingRight", "paddingBottom", "paddingLeft",
  "margin", "marginTop", "marginRight", "marginBottom", "marginLeft",
  "fontSize", "fontWeight", "fontFamily", "lineHeight", "textAlign",
  "flexDirection", "alignItems", "justifyContent", "gap", "flexWrap",
  "whiteSpace", "overflow", "borderRadius", "boxSizing",
  "borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth",
  "borderTopStyle", "borderRightStyle", "borderBottomStyle", "borderLeftStyle",
  "verticalAlign", "letterSpacing",
] as const;

export function PdfDownloadButton({
  quoteNumber,
  clientName: _clientName,
  variant = "default",
  size = "default",
  className,
  label = "PDF 다운로드",
}: PdfDownloadButtonProps) {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      const html2canvas = (await import("html2canvas")).default;
      const { jsPDF } = await import("jspdf");

      const el = document.getElementById("quote-document");
      if (!el) throw new Error("견적서 영역을 찾을 수 없습니다");

      const canvas = await html2canvas(el, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        onclone: (clonedDoc: Document, clonedEl: HTMLElement) => {
          // html2canvas 1.x는 TailwindCSS v4의 oklch()/lab() 색상 함수를 파싱하지 못함
          // 해결: 클론 문서의 모든 stylesheet를 제거하고 computed style을 inline으로 적용

          // Step 1: 외부/내부 stylesheet 전체 제거 (oklch/lab 파싱 오류 원천 차단)
          clonedDoc
            .querySelectorAll('link[rel="stylesheet"], style')
            .forEach((s) => s.remove());

          // Step 2: 원본 요소의 computed style을 inline으로 적용
          const origEls = [el, ...Array.from(el.querySelectorAll<Element>("*"))];
          const cloneEls = [clonedEl, ...Array.from(clonedEl.querySelectorAll<HTMLElement>("*"))];

          origEls.forEach((orig, i) => {
            const clone = cloneEls[i];
            if (!clone?.style) return;
            const s = window.getComputedStyle(orig);

            // 색상 속성: canvas 2D로 oklch/lab → rgba 변환
            COLOR_PROPS.forEach((prop) => {
              clone.style[prop] = toRgba(s[prop]);
            });

            // 레이아웃 속성: 그대로 복사
            LAYOUT_PROPS.forEach((prop) => {
              clone.style[prop] = s[prop];
            });
          });
        },
      });

      const imgWidth = 210;
      const imgHeight = (canvas.height / canvas.width) * imgWidth;

      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, imgWidth, imgHeight);

      const date = new Date().toISOString().slice(0, 10).replace(/-/g, "");
      pdf.save(`견적서_${quoteNumber}_${date}.pdf`);
    } catch (err) {
      console.error("[PDF] 다운로드 실패:", err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      onClick={handleDownload}
      disabled={isDownloading}
      aria-label="견적서를 PDF로 다운로드"
    >
      {isDownloading ? (
        <Loader2 className="size-4 animate-spin" aria-hidden="true" />
      ) : (
        <Download className="size-4" aria-hidden="true" />
      )}
      <span>{isDownloading ? "저장 중..." : label}</span>
    </Button>
  );
}
