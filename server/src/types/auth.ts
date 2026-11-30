export interface LoginInput {
  email: string;
  password: string;
}

export interface RegisterInput {
  email: string;
  password: string;
  username: string;
}

export interface AuthUserDto {
  avatarUrl: string | null;
  email: string;
  id: string;
  username: string;
}

export interface MockCredential {
  passwordHash: string;
  userId: string;
}
