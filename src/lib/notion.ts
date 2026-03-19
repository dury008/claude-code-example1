import { Client } from "@notionhq/client";
import type { Quote, QuoteListItem, LineItem, QuoteStatus } from "@/types/quote";

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const INVOICES_DB_ID = process.env.NOTION_DATABASE_ID ?? "";

/**
 * Item 페이지 ID 배열을 받아 LineItem 데이터를 조회합니다.
 * Invoice의 `항목` relation에서 추출한 ID를 직접 사용하므로 Items DB ID 불필요.
 */
async function getLineItemsByIds(ids: string[]): Promise<LineItem[]> {
  if (ids.length === 0) return [];

  const pages = await Promise.all(
    ids.map((id) => notion.pages.retrieve({ page_id: id }))
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return pages.map((page: any) => {
    const props = page.properties;
    const description: string = props["항목명"]?.title?.[0]?.plain_text ?? "";
    const quantity: number = props["수량"]?.number ?? 0;
    const unit_price: number = props["단가"]?.number ?? 0;
    // Notion Formula 결과값 사용, 없으면 직접 계산
    const amount: number = props["금액"]?.formula?.number ?? quantity * unit_price;

    return { description, quantity, unit_price, amount };
  });
}

/**
 * Notion Invoices DB 페이지 properties를 파싱합니다.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function parseInvoiceProperties(page: any): Omit<Quote, "id" | "line_items"> {
  const props = page.properties;

  const quote_number: string = props["견적서 번호"]?.title?.[0]?.plain_text ?? "";
  const client_name: string = props["클라이언트명"]?.rich_text?.[0]?.plain_text ?? "";
  const status: QuoteStatus = (props["상태"]?.select?.name as QuoteStatus) ?? "대기";
  const total_amount: number = props["총 금액"]?.number ?? 0;
  const valid_until: string = props["유효기간"]?.date?.start ?? "";

  // 발행일: Notion created_time 자동 사용
  const issued_at: string = page.created_time ?? "";

  return { quote_number, client_name, issued_at, valid_until, status, total_amount };
}

/**
 * 특정 견적서를 Notion에서 조회합니다.
 */
export async function getQuoteById(id: string): Promise<Quote | null> {
  try {
    const page = await notion.pages.retrieve({ page_id: id });
    const parsed = parseInvoiceProperties(page);
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const itemIds: string[] = (page as any).properties["항목"]?.relation?.map((r: any) => r.id) ?? [];
    const line_items = await getLineItemsByIds(itemIds);

    return {
      id: (page as { id: string }).id,
      ...parsed,
      line_items,
    };
  } catch {
    return null;
  }
}

/**
 * Notion Invoices DB의 전체 견적서 목록을 조회합니다. (관리자 전용)
 */
export async function getAllQuotes(): Promise<QuoteListItem[]> {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const response = await (notion as any).request({
    path: `databases/${INVOICES_DB_ID}/query`,
    method: "POST",
    body: {
      sorts: [{ timestamp: "created_time", direction: "descending" }],
    },
  }) as { results: unknown[] };

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return response.results.map((page: any) => {
    const parsed = parseInvoiceProperties(page);
    return {
      id: page.id as string,
      ...parsed,
      share_url: `${baseUrl}/quote/${page.id}`,
    };
  });
}
