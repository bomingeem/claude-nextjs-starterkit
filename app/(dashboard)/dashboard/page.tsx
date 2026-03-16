import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, Activity, TrendingUp, Database } from "lucide-react";

const stats = [
  {
    title: "총 사용자",
    value: "3",
    description: "목 데이터 기준",
    icon: Users,
    trend: "+12%",
  },
  {
    title: "API 요청",
    value: "1,234",
    description: "지난 24시간",
    icon: Activity,
    trend: "+5%",
  },
  {
    title: "서비스 가동률",
    value: "99.9%",
    description: "지난 30일",
    icon: TrendingUp,
    trend: "안정적",
  },
  {
    title: "데이터베이스",
    value: "인메모리",
    description: "목 데이터 사용 중",
    icon: Database,
    trend: "목 모드",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* 페이지 헤더 */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">대시보드</h1>
        <p className="text-muted-foreground">
          Next.js v15 스타터킷에 오신 것을 환영합니다.
        </p>
      </div>

      {/* 통계 카드 */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center gap-2 mt-1">
                <p className="text-xs text-muted-foreground">
                  {stat.description}
                </p>
                <Badge variant="secondary" className="text-xs">
                  {stat.trend}
                </Badge>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 최근 활동 / 스켈레톤 예시 */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>최근 활동</CardTitle>
            <CardDescription>
              실제 프로젝트에서 데이터베이스 연동 후 사용
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* 스켈레톤 로딩 예시 */}
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-3">
                <Skeleton className="h-9 w-9 rounded-full" />
                <div className="space-y-1.5 flex-1">
                  <Skeleton className="h-4 w-[200px]" />
                  <Skeleton className="h-3 w-[150px]" />
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>빠른 시작 가이드</CardTitle>
            <CardDescription>스타터킷 사용 방법</CardDescription>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3 text-sm">
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  1
                </span>
                <span className="text-muted-foreground">
                  <code className="rounded bg-muted px-1 py-0.5 text-foreground">
                    .env.local.example
                  </code>
                  을 복사하여{" "}
                  <code className="rounded bg-muted px-1 py-0.5 text-foreground">
                    .env.local
                  </code>{" "}
                  생성
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  2
                </span>
                <span className="text-muted-foreground">
                  실제 데이터베이스 연결 후 Repository 레이어 수정
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  3
                </span>
                <span className="text-muted-foreground">
                  인증 시스템 (NextAuth 등) 연동 후 미들웨어 수정
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                  4
                </span>
                <span className="text-muted-foreground">
                  도메인에 맞게 타입, 서비스, 컴포넌트 확장
                </span>
              </li>
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
