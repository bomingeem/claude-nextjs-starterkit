import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { ROUTES } from "@/lib/constants";

// 인증이 필요한 보호 라우트 패턴
const protectedRoutes = [
  "/dashboard",
  "/profile",
  "/settings",
];

// 인증된 사용자가 접근 불가한 라우트 (로그인/회원가입 등)
const authRoutes = [
  "/login",
  "/signup",
];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 쿠키에서 인증 토큰 확인 (실제 구현 시 NextAuth 세션 등으로 교체)
  const isAuthenticated = request.cookies.has("auth-token");

  // 보호 라우트 접근 시 미인증 상태면 로그인 페이지로 리다이렉트
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedRoute && !isAuthenticated) {
    const loginUrl = new URL(ROUTES.LOGIN, request.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  // 인증된 사용자가 로그인 페이지 접근 시 대시보드로 리다이렉트
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  if (isAuthRoute && isAuthenticated) {
    return NextResponse.redirect(new URL(ROUTES.DASHBOARD, request.url));
  }

  return NextResponse.next();
}

// 미들웨어 적용 경로 설정 (정적 파일 제외)
export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
};
