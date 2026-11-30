import type { Request, Response } from "express";
import { loginSchema, registerSchema } from "@/schemas/auth";
import * as authService from "@/services/auth";

export function login(req: Request, res: Response): void {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Datos inválidos" });
    return;
  }

  const user = authService.login(parsed.data);
  if (!user) {
    res.status(401).json({ error: "Email o contraseña incorrectos" });
    return;
  }

  res.json(user);
}

export function register(req: Request, res: Response): void {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.issues[0]?.message ?? "Datos inválidos" });
    return;
  }

  if (authService.findUserByEmail(parsed.data.email)) {
    res.status(409).json({ error: "Ese email ya está registrado" });
    return;
  }

  if (authService.findUserByUsername(parsed.data.username)) {
    res.status(409).json({ error: "Ese nombre de usuario ya está en uso" });
    return;
  }

  const user = authService.register(parsed.data);
  res.status(201).json(user);
}

export function logout(_req: Request, res: Response): void {
  authService.logout();
  res.status(200).json({ success: true });
}
