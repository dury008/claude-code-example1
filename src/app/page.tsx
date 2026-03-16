import { MainLayout } from "@/components/layout/main-layout";
import { PageHeader } from "@/components/common/page-header";
import { SectionContainer } from "@/components/common/section-container";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Home() {
  return (
    <MainLayout>
      {/* Hero */}
      <SectionContainer className="py-12 md:py-20">
        <PageHeader
          heading="Next.js Starter Kit"
          subheading="Next.js 16 · Tailwind CSS v4 · shadcn/ui · TypeScript · 커스텀 훅 · 유틸리티 함수가 포함된 프로덕션 준비 스타터킷입니다."
        >
          <div className="flex flex-wrap gap-3 pt-2">
            <Button size="lg">시작하기</Button>
            <Button size="lg" variant="outline">
              GitHub 보기
            </Button>
          </div>
        </PageHeader>

        {/* Badge stack */}
        <div className="flex flex-wrap gap-2">
          {[
            "Next.js 16",
            "React 19",
            "TypeScript 5",
            "Tailwind CSS v4",
            "shadcn/ui",
            "next-themes",
          ].map((tech) => (
            <Badge key={tech} variant="secondary">
              {tech}
            </Badge>
          ))}
        </div>
      </SectionContainer>

      <Separator />

      {/* Components Showcase */}
      <SectionContainer id="components" className="py-12">
        <h2 className="text-2xl font-bold mb-8">컴포넌트</h2>
        <Tabs defaultValue="buttons">
          <TabsList>
            <TabsTrigger value="buttons">Buttons</TabsTrigger>
            <TabsTrigger value="cards">Cards</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
          </TabsList>

          <TabsContent value="buttons" className="mt-6">
            <div className="flex flex-wrap gap-3">
              <Button>Default</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Destructive</Button>
              <Button variant="link">Link</Button>
              <Button size="sm">Small</Button>
              <Button size="lg">Large</Button>
              <Button disabled>Disabled</Button>
            </div>
          </TabsContent>

          <TabsContent value="cards" className="mt-6">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <CardTitle>컴포넌트 카드</CardTitle>
                  <CardDescription>
                    shadcn/ui의 재사용 가능한 Card 컴포넌트입니다.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="" />
                      <AvatarFallback>SK</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-medium">Starter Kit</p>
                      <p className="text-xs text-muted-foreground">
                        Next.js + shadcn/ui
                      </p>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex gap-2">
                  <Badge>New</Badge>
                  <Badge variant="secondary">Stable</Badge>
                  <Badge variant="outline">v1.0</Badge>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>다크 모드 지원</CardTitle>
                  <CardDescription>
                    next-themes로 라이트/다크/시스템 테마를 지원합니다.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    우측 상단의 테마 토글 버튼으로 테마를 변경해보세요.
                  </p>
                </CardContent>
                <CardFooter>
                  <Badge variant="outline">next-themes</Badge>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>반응형 레이아웃</CardTitle>
                  <CardDescription>
                    모바일부터 데스크탑까지 완전한 반응형 디자인입니다.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Tailwind CSS v4의 반응형 유틸리티 클래스를 활용합니다.
                  </p>
                </CardContent>
                <CardFooter>
                  <Badge variant="outline">Tailwind v4</Badge>
                </CardFooter>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="forms" className="mt-6">
            <div className="max-w-sm space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">이메일</Label>
                <Input id="email" type="email" placeholder="you@example.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="name">이름</Label>
                <Input id="name" placeholder="홍길동" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">비밀번호</Label>
                <Input id="password" type="password" placeholder="••••••••" />
              </div>
              <Button className="w-full">제출</Button>
            </div>
          </TabsContent>
        </Tabs>
      </SectionContainer>

      <Separator />

      {/* Hooks */}
      <SectionContainer id="hooks" className="py-12">
        <h2 className="text-2xl font-bold mb-4">커스텀 훅</h2>
        <p className="text-muted-foreground mb-8">
          프로젝트에서 바로 사용할 수 있는 유용한 React 훅 모음입니다.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: "useLocalStorage",
              signature: "useLocalStorage<T>(key, initialValue)",
              desc: "JSON 직렬화와 SSR 안전성을 지원하는 localStorage 상태 관리 훅입니다.",
            },
            {
              name: "useMediaQuery",
              signature: "useMediaQuery(query)",
              desc: "반응형 미디어 쿼리를 리액티브하게 처리합니다. useIsMobile, useIsDesktop 편의 훅 포함.",
            },
            {
              name: "useDebounce",
              signature: "useDebounce<T>(value, delay)",
              desc: "입력값을 지정된 지연 시간만큼 디바운스하여 불필요한 연산을 줄입니다.",
            },
          ].map((hook) => (
            <Card key={hook.name}>
              <CardHeader>
                <CardTitle className="font-mono text-base">{hook.name}</CardTitle>
                <CardDescription className="font-mono text-xs text-muted-foreground">
                  {hook.signature}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{hook.desc}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </SectionContainer>

      <Separator />

      {/* Utilities */}
      <SectionContainer id="utilities" className="py-12">
        <h2 className="text-2xl font-bold mb-4">유틸리티 함수</h2>
        <p className="text-muted-foreground mb-8">
          <code className="text-sm font-mono bg-muted px-1.5 py-0.5 rounded">
            src/lib/utils.ts
          </code>
          에서 제공하는 헬퍼 함수들입니다.
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              name: "cn()",
              desc: "clsx + tailwind-merge를 결합한 클래스명 병합 함수입니다.",
            },
            {
              name: "formatDate()",
              desc: "Intl.DateTimeFormat 기반의 로케일 인식 날짜 포맷 함수입니다.",
            },
            {
              name: "formatCurrency()",
              desc: "Intl.NumberFormat 기반의 통화 포맷 함수입니다.",
            },
            {
              name: "truncateText()",
              desc: "단어 경계를 유지하며 텍스트를 지정된 길이로 자릅니다.",
            },
          ].map((util) => (
            <Card key={util.name}>
              <CardHeader>
                <CardTitle className="font-mono text-sm">{util.name}</CardTitle>
                <CardDescription className="text-xs">{util.desc}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </SectionContainer>
    </MainLayout>
  );
}
