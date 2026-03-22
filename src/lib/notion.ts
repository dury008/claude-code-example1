import { Client } from "@notionhq/client";
import type { QueryDataSourceResponse } from "@notionhq/client/build/src/api-endpoints";
import { unstable_cache } from "next/cache";
import type { Quote, QuoteListItem, LineItem, QuoteStatus } from "@/types/quote";

if (!process.env.NOTION_API_KEY) {
  console.warn("[notion] NOTION_API_KEY 환경변수가 설정되지 않았습니다");
}
if (!process.env.NOTION_DATABASE_ID) {
  console.warn("[notion] NOTION_DATABASE_ID 환경변수가 설정되지 않았습니다");
}

const notion = new Client({
  auth: process.env.NOTION_API_KEY,
});

const INVOICES_DB_ID = process.env.NOTION_DATABASE_ID ?? "";

/** Notion 페이지 ID 유효성 검사 (32자 hex 또는 UUID 형식) */
function isValidNotionId(id: string): boolean {
  const normalized = id.replace(/-/g, "");
  return /^[a-f0-9]{32}$/i.test(normalized);
}

/**
 * Item 페이지 ID 배열을 받아 LineItem 데이터를 조회합니다.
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
  const status: QuoteStatus =
    ((props["상태"]?.select?.name ?? props["상태"]?.status?.name) as QuoteStatus) ?? "대기";
  const total_amount: number = props["총 금액"]?.number ?? 0;
  const valid_until: string = props["유효기간"]?.date?.start ?? "";
  const issued_at: string = page.created_time ?? "";

  return { quote_number, client_name, issued_at, valid_until, status, total_amount };
}

/**
 * 특정 견적서를 Notion에서 조회합니다.
 */
async function _getQuoteById(id: string): Promise<Quote | null> {
  if (!isValidNotionId(id)) return null;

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

export const getQuoteById = unstable_cache(
  _getQuoteById,
  ["quote-by-id"],
  { revalidate: 60 }
);

/**
 * Notion Invoices DB의 전체 견적서 목록을 조회합니다. (관리자 전용)
 * 페이지네이션을 통해 100건 초과 데이터도 모두 조회합니다.
 */
async function _getAllQuotes(): Promise<QuoteListItem[]> {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL ?? "";
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const allResults: any[] = [];
  let hasMore = true;
  let startCursor: string | undefined = undefined;

  while (hasMore) {
    const response: QueryDataSourceResponse = await notion.dataSources.query({
      data_source_id: INVOICES_DB_ID,
      sorts: [{ timestamp: "created_time", direction: "descending" }],
      ...(startCursor ? { start_cursor: startCursor } : {}),
    });

    allResults.push(...response.results);
    hasMore = response.has_more;
    startCursor = response.next_cursor ?? undefined;
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return allResults.map((page: any) => {
    const parsed = parseInvoiceProperties(page);
    return {
      id: page.id as string,
      ...parsed,
      share_url: `${baseUrl}/quote/${page.id}`,
    };
  });
}

export const getAllQuotes = unstable_cache(
  _getAllQuotes,
  ["all-quotes"],
  { revalidate: 30 }
);
