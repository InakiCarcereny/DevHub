import type { MockCredential } from "@/types/auth";

// Contraseña de demo para TODAS las cuentas semilla: "devhub123"
const DEMO_PASSWORD_HASH = "$2b$10$4zH2Fq5TD3LI/aLSa02J2.4/K9ec.QaKtwAqxI7sj3t62h1jqqMRe";

export const mockCredentials: MockCredential[] = [
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u1" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u2" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u3" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u4" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u5" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u6" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u7" },
  { passwordHash: DEMO_PASSWORD_HASH, userId: "u8" },
];
