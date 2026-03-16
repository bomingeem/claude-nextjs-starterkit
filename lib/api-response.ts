import { NextResponse } from "next/server";
import { ApiResponse, PaginatedResponse } from "@/types/api";
import { HTTP_STATUS } from "@/lib/constants";

// 성공 응답 생성
export function successResponse<T>(
  data: T,
  message?: string,
  status: number = HTTP_STATUS.OK
): NextResponse<ApiResponse<T>> {
  return NextResponse.json(
    {
      success: true,
      data,
      message,
    },
    { status }
  );
}

// 생성 성공 응답 (201)
export function createdResponse<T>(
  data: T,
  message?: string
): NextResponse<ApiResponse<T>> {
  return successResponse(data, message, HTTP_STATUS.CREATED);
}

// 페이지네이션 응답 생성
export function paginatedResponse<T>(
  items: T[],
  total: number,
  page: number,
  pageSize: number,
  message?: string
): NextResponse<ApiResponse<PaginatedResponse<T>>> {
  return NextResponse.json(
    {
      success: true,
      data: {
        items,
        total,
        page,
        pageSize,
        totalPages: Math.ceil(total / pageSize),
      },
      message,
    },
    { status: HTTP_STATUS.OK }
  );
}

// 에러 응답 생성
export function errorResponse(
  code: string,
  message: string,
  status: number = HTTP_STATUS.INTERNAL_SERVER_ERROR,
  details?: Record<string, unknown>
): NextResponse<ApiResponse<never>> {
  return NextResponse.json(
    {
      success: false,
      error: {
        code,
        message,
        details,
      },
    },
    { status }
  );
}

// 404 Not Found 응답
export function notFoundResponse(
  resource: string = "리소스"
): NextResponse<ApiResponse<never>> {
  return errorResponse(
    "NOT_FOUND",
    `${resource}를 찾을 수 없습니다.`,
    HTTP_STATUS.NOT_FOUND
  );
}

// 400 Bad Request 응답
export function badRequestResponse(
  message: string = "잘못된 요청입니다.",
  details?: Record<string, unknown>
): NextResponse<ApiResponse<never>> {
  return errorResponse(
    "BAD_REQUEST",
    message,
    HTTP_STATUS.BAD_REQUEST,
    details
  );
}
