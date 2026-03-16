// 사용자 역할 타입
export type UserRole = "admin" | "user" | "guest";

// 사용자 도메인 타입
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
  createdAt: string;
  updatedAt: string;
}

// 사용자 생성 DTO
export interface CreateUserDto {
  name: string;
  email: string;
  role?: UserRole;
  avatarUrl?: string;
}

// 사용자 수정 DTO
export interface UpdateUserDto {
  name?: string;
  email?: string;
  role?: UserRole;
  avatarUrl?: string;
}

// 사용자 목록 쿼리 파라미터
export interface UserQueryParams {
  page?: number;
  pageSize?: number;
  role?: UserRole;
  search?: string;
}
