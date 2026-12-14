import type { Request } from "express";
import { UnauthorizedError } from "../errors";
import { readSession } from "../session";

export type Caller = {
  userId: string;
  email: string;
};

export function readCaller(req: Request): Caller {
  const header = req.header("authorization");
  const prefix = "Bearer ";

  if (!header?.startsWith(prefix)) {
    throw new UnauthorizedError("Ongeldige sessie.");
  }

  const token = header.slice(prefix.length).trim();

  if (!token) {
    throw new UnauthorizedError("Ongeldige sessie.");
  }

  const session = readSession(token);

  return { userId: session.sub, email: session.email };
}
