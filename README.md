# Notion 견적서 뷰어

Notion에서 작성한 견적서를 클라이언트가 별도 계정 없이 웹 링크로 확인하고 PDF로 다운받을 수 있는 서비스입니다.

## 프로젝트 개요

**목적**: 1인 개발자/프리랜서가 Notion으로 관리하는 견적서를 클라이언트에게 링크 하나로 공유하고, 클라이언트는 로그인 없이 견적 내용을 확인하고 PDF로 저장할 수 있게 한다.

**사용자**:
- 클라이언트 (비로그인): 공유 링크로 견적서 열람 및 PDF 다운로드
- 관리자 (로그인 필요): 견적서 목록 조회 및 공유 링크 복사

## 주요 페이지

| 경로 | 설명 | 인증 |
|------|------|------|
| `/login` | 관리자 로그인 페이지 | 불필요 |
| `/admin` | 견적서 목록 및 링크 복사 | 관리자 전용 |
| `/quote/[id]` | 견적서 상세 및 PDF 다운로드 | 불필요 (공개) |

## 핵심 기능

- **Notion DB 연동**: Notion API로 견적서 데이터를 실시간 조회
- **견적서 웹 뷰**: 고유 URL로 접근하는 클라이언트용 견적서 조회 페이지
- **PDF 다운로드**: html2canvas + jsPDF로 클라이언트 측 PDF 생성
- **공유 링크 생성**: Notion 페이지 ID 기반 고유 URL 클립보드 복사
- **관리자 인증**: iron-session 기반 단일 계정 세션 관리
- **링크 유효성 검사**: 유효기간 만료 및 Draft 상태 접근 차단

## 기술 스택

- **Framework**: Next.js 16 (App Router)
- **Runtime**: React 19
- **Language**: TypeScript 5
- **Styling**: TailwindCSS v4
- **UI Components**: shadcn/ui + Lucide React
- **Notion API**: @notionhq/client (서버 사이드 전용)
- **PDF 생성**: html2canvas + jsPDF
- **인증**: iron-session
- **배포**: Vercel

## 시작하기

### 1. 의존성 설치

```bash
npm install
```

### 2. 환경변수 설정

```bash
cp .env.local.example .env.local
```

`.env.local` 파일을 열어 아래 값들을 설정합니다:

```bash
NOTION_API_KEY=secret_xxxxx          # Notion Integration 토큰
NOTION_DATABASE_ID=xxxxx             # 연동할 Notion 데이터베이스 ID
ADMIN_ID=admin                       # 관리자 로그인 ID
ADMIN_PASSWORD=your-secure-password  # 관리자 로그인 비밀번호
SESSION_SECRET=your-32-char-secret   # 세션 암호화 키 (32자 이상)
NEXT_PUBLIC_BASE_URL=http://localhost:3000  # 서비스 URL
```

### 3. Notion 설정

1. [Notion Integrations](https://www.notion.so/my-integrations)에서 Integration 생성
2. 견적서 데이터베이스에 Integration 연결 (데이터베이스 > ... > Connections)
3. 데이터베이스 스키마 설정 (docs/PRD.md의 Notion 데이터베이스 스키마 참고)

### 4. 개발 서버 실행

```bash
npm run dev
```

[http://localhost:3000](http://localhost:3000)에서 확인합니다.

### 5. 빌드

```bash
npm run build
npm run start
```

## API 엔드포인트

| 메서드 | 경로 | 설명 | 인증 |
|--------|------|------|------|
| `GET` | `/api/quotes/[id]` | 특정 견적서 조회 | 불필요 |
| `POST` | `/api/auth/login` | 관리자 로그인 | 불필요 |
| `POST` | `/api/auth/logout` | 로그아웃 | 불필요 |
| `GET` | `/api/admin/quotes` | 전체 견적서 목록 | 관리자 세션 필요 |

## 개발 상태

- [x] 기본 프로젝트 구조 설정
- [x] 타입 정의 (Quote, LineItem, QuoteStatus)
- [x] Notion API 클라이언트 (src/lib/notion.ts)
- [x] 인증 유틸리티 (src/lib/auth.ts)
- [x] API 라우트 스캐폴딩
- [x] 페이지 스캐폴딩
- [ ] 로그인 폼 컴포넌트 구현
- [ ] 견적서 목록 테이블 컴포넌트 구현
- [ ] 견적서 문서 뷰 컴포넌트 구현
- [ ] PDF 다운로드 기능 구현
- [ ] 오류 페이지 구현

## 문서

- [PRD 문서](./docs/PRD.md) - 상세 요구사항 및 기능 명세
- [개발 가이드](./CLAUDE.md) - 개발 지침 (존재 시)
