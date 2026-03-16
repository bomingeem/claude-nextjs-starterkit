import { successResponse } from "@/lib/api-response";
import { APP_NAME, APP_VERSION } from "@/lib/constants";

// 헬스체크 엔드포인트
export async function GET() {
  return successResponse({
    status: "healthy",
    app: APP_NAME,
    version: APP_VERSION,
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV,
  });
}
