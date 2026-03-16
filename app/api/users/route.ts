import { NextRequest } from "next/server";
import { userService } from "@/services/user.service";
import {
  successResponse,
  createdResponse,
  errorResponse,
  badRequestResponse,
  paginatedResponse,
} from "@/lib/api-response";
import { HTTP_STATUS } from "@/lib/constants";
import { CreateUserDto } from "@/types/user";

// 사용자 목록 조회 Controller
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const page = Number(searchParams.get("page") ?? 1);
    const pageSize = Number(searchParams.get("pageSize") ?? 10);
    const role = searchParams.get("role") as "admin" | "user" | "guest" | null;
    const search = searchParams.get("search") ?? undefined;

    const result = await userService.getUsers({
      page,
      pageSize,
      role: role ?? undefined,
      search,
    });

    return paginatedResponse(
      result.items,
      result.total,
      result.page,
      result.pageSize
    );
  } catch (error) {
    console.error("GET /api/users error:", error);
    return errorResponse(
      "INTERNAL_ERROR",
      "사용자 목록 조회 중 오류가 발생했습니다.",
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}

// 사용자 생성 Controller
export async function POST(request: NextRequest) {
  try {
    const body = await request.json() as CreateUserDto;

    // 필수 필드 검증
    if (!body.name || !body.email) {
      return badRequestResponse("이름과 이메일은 필수입니다.", {
        required: ["name", "email"],
      });
    }

    const user = await userService.createUser(body);
    return createdResponse(user, "사용자가 생성되었습니다.");
  } catch (error) {
    // 에러 코드 기반 응답 분기
    if (error instanceof Error) {
      switch (error.message) {
        case "USER_ALREADY_EXISTS":
          return errorResponse(
            "USER_ALREADY_EXISTS",
            "이미 사용 중인 이메일입니다.",
            HTTP_STATUS.CONFLICT
          );
        case "INVALID_EMAIL":
          return badRequestResponse("올바른 이메일 형식이 아닙니다.");
      }
    }

    console.error("POST /api/users error:", error);
    return errorResponse(
      "INTERNAL_ERROR",
      "사용자 생성 중 오류가 발생했습니다.",
      HTTP_STATUS.INTERNAL_SERVER_ERROR
    );
  }
}
