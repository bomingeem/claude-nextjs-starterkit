import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Layers,
  Zap,
  Shield,
  Palette,
  Code2,
  ArrowRight,
} from "lucide-react";
import { APP_NAME, ROUTES } from "@/lib/constants";

const features = [
  {
    icon: Layers,
    title: "레이어드 아키텍처",
    description:
      "Controller → Service → Repository 패턴으로 명확한 관심사 분리",
    badge: "Architecture",
  },
  {
    icon: Zap,
    title: "Next.js v15",
    description:
      "App Router, Server Components, Typed Routes 등 최신 기능 활용",
    badge: "Framework",
  },
  {
    icon: Palette,
    title: "TailwindCSS v4 + shadcn/ui",
    description: "CSS 기반 테마 설정과 재사용 가능한 UI 컴포넌트 라이브러리",
    badge: "UI",
  },
  {
    icon: Shield,
    title: "TypeScript 완전 지원",
    description: "엄격한 타입 시스템으로 런타임 에러 사전 방지",
    badge: "Type Safety",
  },
  {
    icon: Code2,
    title: "개발 생산성",
    description: "커스텀 훅, 유틸리티 함수, 일관된 API 응답 형식 제공",
    badge: "DX",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted/30">
      {/* 헤더 */}
      <header className="border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-7xl items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-xs font-bold text-primary-foreground">
              N
            </div>
            <span className="font-semibold">{APP_NAME}</span>
          </div>
          <Button asChild size="sm">
            <Link href={ROUTES.DASHBOARD}>
              대시보드 시작하기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </header>

      {/* 히어로 섹션 */}
      <section className="mx-auto w-full max-w-7xl px-4 py-24 text-center">
        <Badge variant="secondary" className="mb-4">
          v0.1.0 — Next.js v15 기반
        </Badge>
        <h1 className="mb-6 text-5xl font-bold tracking-tight">
          프로덕션 레디
          <br />
          <span className="text-muted-foreground">Next.js 스타터킷</span>
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground">
          새 프로젝트 시작 시 반복되는 보일러플레이트를 제거합니다.
          레이어드 아키텍처, 타입 안전성, 다크모드가 즉시 사용 가능합니다.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Button asChild size="lg">
            <Link href={ROUTES.DASHBOARD}>
              대시보드 보기
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
          <Button variant="outline" size="lg" asChild>
            <a href={ROUTES.API.HEALTH} target="_blank" rel="noreferrer">
              API 상태 확인
            </a>
          </Button>
        </div>
      </section>

      {/* 기능 카드 섹션 */}
      <section className="mx-auto w-full max-w-7xl px-4 pb-24">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card
              key={feature.title}
              className="transition-shadow hover:shadow-md"
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <feature.icon className="h-8 w-8 text-primary" />
                  <Badge variant="outline">{feature.badge}</Badge>
                </div>
                <CardTitle className="mt-4">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent />
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
