import type { MockUserRecord } from "@/types/user";

export let CURRENT_USER_ID = "u1";

export function setCurrentSessionUser(id: string): void {
  CURRENT_USER_ID = id;
}

export const mockUsers: MockUserRecord[] = [
  {
    avatarUrl: null,
    bio: "Estudiante de Ingeniería en Sistemas, me gusta el backend.",
    coverUrl: null,
    createdAt: "2024-03-01T12:00:00.000Z",
    email: "inaki.carcereny@devhub.dev",
    id: "u1",
    location: "Córdoba, Argentina",
    username: "inaki.carcereny",
    website: "https://github.com/InakiCarcereny",
  },
  {
    avatarUrl: null,
    bio: "Frontend developer, fan de React y TypeScript.",
    coverUrl: null,
    createdAt: "2024-01-15T12:00:00.000Z",
    email: "valentin.depascale@devhub.dev",
    id: "u2",
    location: "Rosario, Argentina",
    username: "valentin.depascale",
    website: null,
  },
  {
    avatarUrl: null,
    bio: "DevOps y bases de datos.",
    coverUrl: null,
    createdAt: "2023-11-20T12:00:00.000Z",
    email: "joaquin.marcilese@devhub.dev",
    id: "u3",
    location: "Buenos Aires, Argentina",
    username: "joaquin.marcilese",
    website: null,
  },
  {
    avatarUrl: null,
    bio: "Full-stack, me gusta el open source.",
    coverUrl: null,
    createdAt: "2024-05-10T12:00:00.000Z",
    email: "alan.hansen@devhub.dev",
    id: "u4",
    location: null,
    username: "alan.hansen",
    website: "https://alanhansen.dev",
  },
  {
    avatarUrl: null,
    bio: null,
    coverUrl: null,
    createdAt: "2024-06-02T12:00:00.000Z",
    email: "ezequiel.barrionuevo@devhub.dev",
    id: "u5",
    location: "Mendoza, Argentina",
    username: "ezequiel.barrionuevo",
    website: null,
  },
  {
    avatarUrl: null,
    bio: "Explorando Rust y sistemas distribuidos.",
    coverUrl: null,
    createdAt: "2024-02-18T12:00:00.000Z",
    email: "naim.neman@devhub.dev",
    id: "u6",
    location: null,
    username: "naim.neman",
    website: null,
  },
  {
    avatarUrl: null,
    bio: "Siempre aprendiendo algo nuevo.",
    coverUrl: null,
    createdAt: "2024-07-22T12:00:00.000Z",
    email: "sofia.gimenez@devhub.dev",
    id: "u7",
    location: "La Plata, Argentina",
    username: "sofia.gimenez",
    website: null,
  },
  {
    avatarUrl: null,
    bio: "Mobile dev, Kotlin y Swift.",
    coverUrl: null,
    createdAt: "2024-04-09T12:00:00.000Z",
    email: "lucas.fernandez@devhub.dev",
    id: "u8",
    location: null,
    username: "lucas.fernandez",
    website: null,
  },
];

export const mockFollows: Array<{ followerId: string; userId: string }> = [
  { followerId: "u1", userId: "u2" },
  { followerId: "u1", userId: "u3" },
  { followerId: "u1", userId: "u6" },
  { followerId: "u2", userId: "u1" },
  { followerId: "u2", userId: "u4" },
  { followerId: "u3", userId: "u1" },
  { followerId: "u4", userId: "u1" },
  { followerId: "u5", userId: "u1" },
  { followerId: "u7", userId: "u1" },
];

export const mockPostsCountByUser: Record<string, number> = {
  u1: 12,
  u2: 5,
  u3: 8,
  u4: 2,
  u5: 0,
  u6: 1,
  u7: 3,
  u8: 0,
};
