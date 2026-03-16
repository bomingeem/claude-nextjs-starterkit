import { User, CreateUserDto, UpdateUserDto, UserQueryParams } from "@/types/user";
import { PaginatedResponse } from "@/types/api";
import { userRepository } from "@/repositories/user.repository";
import { isValidEmail } from "@/lib/utils";

// 사용자 비즈니스 로직 레이어
export class UserService {
  // 사용자 목록 조회 (페이지네이션 적용)
  async getUsers(
    params: UserQueryParams = {}
  ): Promise<PaginatedResponse<User>> {
    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 10;

    const { users, total } = await userRepository.findAll(params);

    return {
      items: users,
      total,
      page,
      pageSize,
      totalPages: Math.ceil(total / pageSize),
    };
  }

  // 특정 사용자 조회
  async getUserById(id: string): Promise<User> {
    const user = await userRepository.findById(id);

    if (!user) {
      throw new Error("USER_NOT_FOUND");
    }

    return user;
  }

  // 사용자 생성 (이메일 중복 검사 포함)
  async createUser(dto: CreateUserDto): Promise<User> {
    // 이메일 형식 유효성 검사
    if (!isValidEmail(dto.email)) {
      throw new Error("INVALID_EMAIL");
    }

    // 이메일 중복 검사
    const existing = await userRepository.findByEmail(dto.email);
    if (existing) {
      throw new Error("USER_ALREADY_EXISTS");
    }

    return userRepository.create(dto);
  }

  // 사용자 수정
  async updateUser(id: string, dto: UpdateUserDto): Promise<User> {
    // 사용자 존재 여부 확인
    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new Error("USER_NOT_FOUND");
    }

    // 이메일 변경 시 중복 검사
    if (dto.email && dto.email !== existing.email) {
      if (!isValidEmail(dto.email)) {
        throw new Error("INVALID_EMAIL");
      }

      const emailExists = await userRepository.findByEmail(dto.email);
      if (emailExists) {
        throw new Error("USER_ALREADY_EXISTS");
      }
    }

    const updated = await userRepository.update(id, dto);
    if (!updated) {
      throw new Error("USER_NOT_FOUND");
    }

    return updated;
  }

  // 사용자 삭제
  async deleteUser(id: string): Promise<void> {
    const existing = await userRepository.findById(id);
    if (!existing) {
      throw new Error("USER_NOT_FOUND");
    }

    await userRepository.delete(id);
  }
}

// 싱글톤 인스턴스
export const userService = new UserService();
