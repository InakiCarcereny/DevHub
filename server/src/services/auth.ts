import bcrypt from "bcrypt";

import { mockCredentials } from "@/data/auth";
import { mockPostsCountByUser, mockUsers, setCurrentSessionUser } from "@/data/users";
import type { AuthUserDto, LoginInput, RegisterInput } from "@/types/auth";
import type { MockUserRecord } from "@/types/user";

const SALT_ROUNDS = 10;

function toAuthUserDto(user: MockUserRecord): AuthUserDto {
  return {
    avatarUrl: user.avatarUrl,
    email: user.email,
    id: user.id,
    username: user.username,
  };
}

export function findUserByEmail(email: string): MockUserRecord | undefined {
  return mockUsers.find((user) => user.email.toLowerCase() === email.toLowerCase());
}

export function findUserByUsername(username: string): MockUserRecord | undefined {
  return mockUsers.find((user) => user.username.toLowerCase() === username.toLowerCase());
}

export function login(input: LoginInput): AuthUserDto | null {
  const user = findUserByEmail(input.email);
  if (!user) return null;

  const credential = mockCredentials.find((c) => c.userId === user.id);
  if (!credential) return null;

  const passwordMatches = bcrypt.compareSync(input.password, credential.passwordHash);
  if (!passwordMatches) return null;

  setCurrentSessionUser(user.id);

  return toAuthUserDto(user);
}

export function register(input: RegisterInput): AuthUserDto {
  const newUser: MockUserRecord = {
    avatarUrl: null,
    bio: null,
    coverUrl: null,
    createdAt: new Date().toISOString(),
    email: input.email,
    id: `user-${Date.now()}`,
    location: null,
    username: input.username,
    website: null,
  };

  mockUsers.push(newUser);
  mockPostsCountByUser[newUser.id] = 0;
  mockCredentials.push({
    passwordHash: bcrypt.hashSync(input.password, SALT_ROUNDS),
    userId: newUser.id,
  });

  setCurrentSessionUser(newUser.id);

  return toAuthUserDto(newUser);
}

export function logout(): void {
  setCurrentSessionUser("u1");
}
