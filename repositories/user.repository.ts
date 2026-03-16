import { User, CreateUserDto, UpdateUserDto, UserQueryParams } from "@/types/user";
import { generateId } from "@/lib/utils";

// 목 데이터
const mockUsers: User[] = [
  {
    id: "1",
    name: "김철수",
    email: "chulsoo@example.com",
    role: "admin",
    avatarUrl: "",
    createdAt: "2024-01-01T00:00:00Z",
    updatedAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "이영희",
    email: "younghee@example.com",
    role: "user",
    avatarUrl: "",
    createdAt: "2024-01-02T00:00:00Z",
    updatedAt: "2024-01-02T00:00:00Z",
  },
  {
    id: "3",
    name: "박민준",
    email: "minjun@example.com",
    role: "user",
    avatarUrl: "",
    createdAt: "2024-01-03T00:00:00Z",
    updatedAt: "2024-01-03T00:00:00Z",
  },
];

// 인메모리 저장소
let users = [...mockUsers];

// 사용자 데이터 액세스 레이어
export class UserRepository {
  // 전체 사용자 목록 조회
  async findAll(params: UserQueryParams = {}): Promise<{ users: User[]; total: number }> {
    let filtered = [...users];

    // 역할 필터
    if (params.role) {
      filtered = filtered.filter((u) => u.role === params.role);
    }

    // 검색 필터 (이름 또는 이메일)
    if (params.search) {
      const search = params.search.toLowerCase();
      filtered = filtered.filter(
        (u) =>
          u.name.toLowerCase().includes(search) ||
          u.email.toLowerCase().includes(search)
      );
    }

    const total = filtered.length;
    const page = params.page ?? 1;
    const pageSize = params.pageSize ?? 10;
    const start = (page - 1) * pageSize;

    return {
      users: filtered.slice(start, start + pageSize),
      total,
    };
  }

  // ID로 사용자 조회
  async findById(id: string): Promise<User | null> {
    return users.find((u) => u.id === id) ?? null;
  }

  // 이메일로 사용자 조회
  async findByEmail(email: string): Promise<User | null> {
    return users.find((u) => u.email === email) ?? null;
  }

  // 사용자 생성
  async create(dto: CreateUserDto): Promise<User> {
    const now = new Date().toISOString();
    const newUser: User = {
      id: generateId(),
      name: dto.name,
      email: dto.email,
      role: dto.role ?? "user",
      avatarUrl: dto.avatarUrl ?? "",
      createdAt: now,
      updatedAt: now,
    };

    users.push(newUser);
    return newUser;
  }

  // 사용자 수정
  async update(id: string, dto: UpdateUserDto): Promise<User | null> {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return null;

    users[index] = {
      ...users[index],
      ...dto,
      updatedAt: new Date().toISOString(),
    };

    return users[index];
  }

  // 사용자 삭제
  async delete(id: string): Promise<boolean> {
    const index = users.findIndex((u) => u.id === id);
    if (index === -1) return false;

    users.splice(index, 1);
    return true;
  }
}

// 싱글톤 인스턴스
export const userRepository = new UserRepository();
