export type QuoteStatus = "대기" | "승인" | "거절";

export interface LineItem {
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

/** 견적서 상세 (공개 API 응답) */
export interface Quote {
  id: string;
  quote_number: string;  // 견적서 번호 (Notion title)
  client_name: string;
  issued_at: string;     // 발행일 (Notion created_time 자동 사용)
  valid_until: string;   // 유효기간 (ISO 8601)
  status: QuoteStatus;
  total_amount: number;
  line_items: LineItem[];
}

/** 견적서 목록 항목 (관리자 API 응답) */
export interface QuoteListItem {
  id: string;
  quote_number: string;
  client_name: string;
  issued_at: string;
  valid_until: string;
  status: QuoteStatus;
  total_amount: number;
  share_url: string;
}

/** API 오류 코드 */
export type QuoteErrorCode = "NOT_FOUND" | "EXPIRED" | "UNAVAILABLE";

export interface QuoteErrorResponse {
  error: QuoteErrorCode;
}
