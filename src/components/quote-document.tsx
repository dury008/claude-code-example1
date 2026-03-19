import { formatCurrency, formatDate, cn } from "@/lib/utils";

/** 견적 항목 타입 */
interface LineItem {
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

/** 견적서 문서 데이터 타입 */
interface QuoteData {
  id: string;
  project_name: string;
  client_name: string;
  status: string;
  total_amount: number;
  valid_until: string;
  issued_at?: string;
  line_items: LineItem[];
}

interface QuoteDocumentProps {
  quote: QuoteData;
  className?: string;
}

/**
 * 견적서 문서 컴포넌트
 * PDF 캡처 대상 영역입니다 (id="quote-document").
 * Noto Sans KR 폰트가 적용되어 PDF 변환 시 한글이 올바르게 표시됩니다.
 */
export function QuoteDocument({ quote, className }: QuoteDocumentProps) {
  /** 현재 날짜 (발행일) */
  const issuedDate = quote.issued_at
    ? formatDate(quote.issued_at)
    : formatDate(new Date().toISOString());

  /** 유효기간 포맷 */
  const validUntilDate = formatDate(quote.valid_until);

  /** 항목 소계 (부가세 제외) */
  const subtotal = quote.line_items.reduce((sum, item) => sum + item.amount, 0);

  /** 부가세 (10%) */
  const vat = Math.round(subtotal * 0.1);

  return (
    /* PDF 캡처 대상 영역 - id 속성 필수 */
    <div
      id="quote-document"
      className={cn(
        /* Noto Sans KR 폰트 적용 (한글 PDF 깨짐 방지) */
        "font-[family-name:var(--font-noto-sans-kr)] bg-white text-gray-900",
        "rounded-xl border border-border/60 overflow-hidden",
        className
      )}
    >
      {/* 견적서 상단 헤더 */}
      <div className="bg-gradient-to-r from-primary/5 to-primary/10 px-8 py-8 border-b border-border/40">
        <div className="flex items-start justify-between gap-4">
          {/* 견적서 제목 영역 */}
          <div>
            <p className="text-xs font-medium text-primary/70 uppercase tracking-widest mb-1">
              QUOTATION
            </p>
            <h1 className="text-2xl font-bold text-gray-900 leading-tight">
              {quote.project_name}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              수신: {quote.client_name} 귀중
            </p>
          </div>

          {/* 견적서 메타 정보 */}
          <div className="text-right shrink-0">
            <dl className="space-y-1 text-sm">
              <div className="flex items-baseline gap-3 justify-end">
                <dt className="text-xs text-gray-400 font-medium">발행일</dt>
                <dd className="text-gray-700 font-medium">{issuedDate}</dd>
              </div>
              <div className="flex items-baseline gap-3 justify-end">
                <dt className="text-xs text-gray-400 font-medium">유효기간</dt>
                <dd className="text-gray-700 font-medium">{validUntilDate}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      {/* 견적 항목 테이블 */}
      <div className="px-8 py-6">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">
          견적 내역
        </h2>

        <table
          className="w-full text-sm"
          aria-label="견적 항목 목록"
        >
          <thead>
            <tr className="border-b-2 border-gray-100">
              <th
                scope="col"
                className="pb-2.5 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide"
              >
                항목
              </th>
              <th
                scope="col"
                className="pb-2.5 text-center text-xs font-semibold text-gray-400 uppercase tracking-wide w-16"
              >
                수량
              </th>
              <th
                scope="col"
                className="pb-2.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wide w-32"
              >
                단가
              </th>
              <th
                scope="col"
                className="pb-2.5 text-right text-xs font-semibold text-gray-400 uppercase tracking-wide w-32"
              >
                금액
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50">
            {quote.line_items.map((item, index) => (
              <tr
                key={index}
                className="group"
              >
                {/* 항목 설명 */}
                <td className="py-3.5">
                  <span className="font-medium text-gray-800">
                    {item.description}
                  </span>
                </td>

                {/* 수량 */}
                <td className="py-3.5 text-center text-gray-500 tabular-nums">
                  {item.quantity}
                </td>

                {/* 단가 */}
                <td className="py-3.5 text-right text-gray-500 tabular-nums">
                  {formatCurrency(item.unit_price)}
                </td>

                {/* 금액 */}
                <td className="py-3.5 text-right font-medium text-gray-800 tabular-nums">
                  {formatCurrency(item.amount)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* 합계 영역 */}
        <div className="mt-6 border-t border-gray-100 pt-4">
          <div className="ml-auto max-w-xs space-y-2">
            {/* 소계 */}
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400">소계</dt>
              <dd className="text-gray-700 tabular-nums font-medium">
                {formatCurrency(subtotal)}
              </dd>
            </div>

            {/* 부가세 (10%) */}
            <div className="flex items-center justify-between text-sm">
              <dt className="text-gray-400">부가세 (10%)</dt>
              <dd className="text-gray-700 tabular-nums font-medium">
                {formatCurrency(vat)}
              </dd>
            </div>

            {/* 총액 */}
            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
              <dt className="text-base font-bold text-gray-900">총 합계</dt>
              <dd className="text-lg font-bold text-primary tabular-nums">
                {formatCurrency(quote.total_amount)}
              </dd>
            </div>
          </div>
        </div>
      </div>

      {/* 견적서 하단 메모 영역 */}
      <div className="px-8 pb-8">
        <div className="rounded-lg bg-gray-50 px-4 py-3 text-xs text-gray-400 space-y-1">
          <p>본 견적서의 유효기간은 {validUntilDate}까지입니다.</p>
          <p>금액은 부가세 포함 기준이며, 계약 조건에 따라 변동될 수 있습니다.</p>
        </div>
      </div>
    </div>
  );
}
