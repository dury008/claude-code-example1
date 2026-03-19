# Development Guidelines — Notion 견적서 뷰어

## Project Overview

- **Purpose**: Notion DB의 견적서를 웹 링크로 공유하고 PDF로 다운받게 하는 서비스
- **Stack**: Next.js 16 (App Router) · TypeScript 5 · React 19 · TailwindCSS v4 · shadcn/ui (base-nova) · @notionhq/client v5 · iron-session · html2canvas + jsPDF · sonner
- **Package manager**: `pnpm` — always use `pnpm add`, never `npm install`

---

## Project Architecture

### Route Map

| Path | Type | Auth | Description |
|------|------|------|-------------|
| `/` | Server Page | — | Redirects to `/admin` |
| `/login` | Server Page | — | Admin login |
| `/admin` | Server Page | Admin required | Quote list |
| `/quote/[id]` | Server Page | — | Public quote detail |
| `/api/quotes/[id]` | Route Handler | — | GET public quote |
| `/api/auth/login` | Route Handler | — | POST login |
| `/api/auth/logout` | Route Handler | — | POST logout |
| `/api/admin/quotes` | Route Handler | Admin required | GET all quotes |

### Key File Responsibilities

| File | Role | Server/Client |
|------|------|---------------|
| `src/lib/notion.ts` | Notion API client, `getQuoteById()`, `getAllQuotes()` | **SERVER ONLY** |
| `src/lib/auth.ts` | `getSession()`, `validateAdminCredentials()`, `isAdminAuthenticated()` | **SERVER ONLY** |
| `src/lib/utils.ts` | `cn()`, `formatDate()`, `formatCurrency()`, `truncateText()` | Both |
| `src/types/quote.ts` | `Quote`, `QuoteListItem`, `LineItem`, `QuoteStatus`, `QuoteErrorCode`, `QuoteErrorResponse` | Both |
| `src/types/index.ts` | Re-exports from `quote.ts` | Both |
| `src/components/ui/` | shadcn/ui primitives | Both |
| `src/components/layout/` | `Header`, `Footer`, `MainLayout` | Server |
| `src/components/common/` | `PageHeader`, `SectionContainer`, `ThemeToggle` | Both |
| `src/hooks/` | `useDebounce`, `useLocalStorage`, `useMediaQuery` | Client |

### Planned Components (not yet created)

| File | Description | Directive |
|------|-------------|-----------|
| `src/components/login-form.tsx` | ID/PW form, POST /api/auth/login | `"use client"` |
| `src/components/quote-table.tsx` | Admin quote list with filter tabs, link copy | `"use client"` |
| `src/components/quote-document.tsx` | PDF capture target area | Server (no state) |
| `src/components/pdf-download-button.tsx` | html2canvas + jsPDF trigger | `"use client"` |

---

## Critical Rules

### Notion API (@notionhq/client v5)

- **`notion.databases.query()` is REMOVED** — use `notion.request()` instead:
  ```ts
  // CORRECT
  await (notion as any).request({
    path: `databases/${DATABASE_ID}/query`,
    method: "POST",
    body: { sorts: [...] },
  });

  // WRONG — will throw
  await notion.databases.query({ database_id: DATABASE_ID });
  ```
- Use `notion.pages.retrieve({ page_id: id })` for single page lookup
- All Notion calls live in `src/lib/notion.ts` only — never call Notion API from pages or route handlers directly

### Authentication Rules

- **Every admin route handler** must call `isAdminAuthenticated()` first; return 401 if false
- **Every admin page** (`/admin`) must call `isAdminAuthenticated()` and `redirect('/login')` if false
- `getSession()` and `isAdminAuthenticated()` are from `src/lib/auth.ts` — server-side only
- `SESSION_SECRET` env var must be 32+ characters; iron-session throws if shorter

### Server vs Client Components

- Default to **Server Components** — no `"use client"` unless component uses hooks, browser APIs, or event handlers
- `"use client"` required for: `LoginForm`, `QuoteTable` (clipboard), `PdfDownloadButton`, `ThemeToggle`
- **Never import `src/lib/notion.ts` or `src/lib/auth.ts` in a client component**

### Next.js 16 Route Params

- `params` in page components and route handlers is `Promise<{ id: string }>` — always `await params`:
  ```ts
  // CORRECT
  const { id } = await params;

  // WRONG — params is a Promise, not an object
  const { id } = params;
  ```

### Data Security

- **`memo` field must never appear in `GET /api/quotes/[id]` response** — public API excludes it
- `memo` is only returned by `GET /api/admin/quotes` (admin-authenticated)
- Environment variables prefixed `NEXT_PUBLIC_` are exposed to the browser — only `NEXT_PUBLIC_BASE_URL` is safe to expose

### Quote Validation Logic (F012)

Apply this order in both the page (`/quote/[id]`) and the route handler (`/api/quotes/[id]`):

1. `getQuoteById(id)` returns `null` → 404 / `notFound()`
2. `quote.status === "Draft"` → 403 `{ error: "UNAVAILABLE" }`
3. `valid_until` date passed (check end-of-day: `expiry.setHours(23,59,59,999)`) → 410 `{ error: "EXPIRED" }`
4. Otherwise → render / 200 OK

---

## Code Conventions

### Utilities — always use these from `@/lib/utils`

```ts
cn(...)              // class merging (clsx + tailwind-merge)
formatDate(date)     // → "2026년 4월 30일"
formatCurrency(n)    // → "₩2,800,000"
truncateText(s, n)   // truncate with ellipsis
```

### Toast Notifications

- Use `sonner` — already mounted in root layout via `<Toaster />`
- Import: `import { toast } from "sonner"`
- Call: `toast.success("링크가 복사되었습니다.")`, `toast.error("오류가 발생했습니다.")`

### Path Aliases

- `@/` → `src/` (tsconfig path alias)
- Always use `@/` imports, never relative `../../`

### TailwindCSS v4

- **No `tailwind.config.js` or `tailwind.config.ts`** — configuration is CSS-only
- Theme variables and custom tokens are in `src/app/globals.css`
- Do not create or modify tailwind config files

### shadcn/ui

- Style: `base-nova` (set in `components.json`) — do not change
- Install new components: `pnpm dlx shadcn@latest add <component>`
- Installed components live in `src/components/ui/`
- Do not manually edit files in `src/components/ui/` unless fixing a bug

### TypeScript

- All components and utilities must be TypeScript
- `any` is allowed only where Notion API types are untyped (add `// eslint-disable-next-line @typescript-eslint/no-explicit-any`)
- Import types with `import type` when only using as a type

---

## PDF Generation (F003)

- Target element: `QuoteDocument` component — must have `id="quote-document"` for `html2canvas` capture
- Apply `font-family: 'Noto Sans KR'` to the `QuoteDocument` wrapper — **required to prevent Korean text corruption in PDF**
- File name format: `견적서_{project_name}_{YYYYMMDD}.pdf`
- Show loading spinner on `PdfDownloadButton` during generation

```ts
// Pattern for PdfDownloadButton
const element = document.getElementById("quote-document");
const canvas = await html2canvas(element, { useCORS: true });
const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
// calculate dimensions and add image...
pdf.save(`견적서_${projectName}_${date}.pdf`);
```

---

## Workflow Rules

### Task File Format

- Location: `/tasks/XXX-description.md` (three-digit zero-padded number)
- Follow structure in `/tasks/000-sample.md` exactly:
  - `## 명세서` → goal and scope
  - `## 관련 기능` → feature IDs (F001–F012)
  - `## 관련 파일` → files to create/modify
  - `## 수락 기준` → acceptance criteria checklist
  - `## 구현 단계` → numbered steps with sub-checklists
  - `## 테스트 체크리스트` → **required for any API/business logic task** (Playwright MCP scenarios)
  - `## 변경 사항 요약` → filled after completion

### Roadmap Updates

- When a task is completed, mark it in `docs/ROADMAP.md` with `-- 완료` and `[x]` checkboxes
- New tasks must be inserted after the last completed task in the appropriate phase

### Testing

- API/business logic tasks: run Playwright MCP E2E tests before marking complete
- Dev server must be running at `http://localhost:3000` before Playwright tests

### Commands

```bash
pnpm dev      # start dev server
pnpm build    # production build
pnpm lint     # eslint check
```

---

## Multi-File Coordination Rules

| When you modify... | Also update... |
|---|---|
| `src/types/quote.ts` | `src/types/index.ts` (re-exports) |
| `src/lib/notion.ts` (add function) | The API route that calls it |
| Add new page under `/admin/*` | Add `isAdminAuthenticated()` guard |
| Add new API route under `/api/admin/*` | Add `isAdminAuthenticated()` guard |
| Complete a task | `docs/ROADMAP.md` — mark task complete |
| Add new component | No need to modify `src/components/ui/` index (no barrel file) |

---

## Prohibited Actions

- **NEVER** call `notion.databases.query()` — it does not exist in v5
- **NEVER** import `src/lib/notion.ts` or `src/lib/auth.ts` in a `"use client"` component
- **NEVER** include `memo` field in `GET /api/quotes/[id]` response
- **NEVER** skip `isAdminAuthenticated()` check in `/api/admin/*` routes or `/admin` page
- **NEVER** use relative imports like `../../lib/utils` — always use `@/lib/utils`
- **NEVER** create `tailwind.config.js` or `tailwind.config.ts`
- **NEVER** use `npm` or `yarn` — only `pnpm`
- **NEVER** set `SESSION_SECRET` to fewer than 32 characters
- **NEVER** expose `NOTION_API_KEY`, `ADMIN_ID`, `ADMIN_PASSWORD`, or `SESSION_SECRET` to the client (no `NEXT_PUBLIC_` prefix on these)
- **NEVER** add `"use client"` to a component that has no interactivity

---

## AI Decision Tree

### Adding a new feature

1. Does it need browser APIs / hooks / event handlers? → `"use client"` component
2. Does it read from Notion? → add function to `src/lib/notion.ts`, call from Server Component or Route Handler
3. Does it need auth? → call `isAdminAuthenticated()` before any logic
4. Does it display currency? → use `formatCurrency()` from `@/lib/utils`
5. Does it display a date? → use `formatDate()` from `@/lib/utils`

### Fixing a Notion API error

1. Check if you're calling `notion.databases.query()` → replace with `notion.request()`
2. Check if `NOTION_DATABASE_ID` or `NOTION_API_KEY` env vars are set
3. Check if you're calling Notion from a client component → move to server

### Adding a shadcn/ui component

1. Run `pnpm dlx shadcn@latest add <component-name>`
2. Component appears in `src/components/ui/` — import from `@/components/ui/<name>`
3. Do not manually copy shadcn component code
