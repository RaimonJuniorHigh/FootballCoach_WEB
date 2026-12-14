import { createHmac, timingSafeEqual } from "crypto";
import { UnauthorizedError } from "./errors";

type SessionPayload = {
  sub: string;
  email: string;
  exp: number;
};

const WEEK_IN_SECONDS = 7 * 24 * 60 * 60;

function secret(): string {
  const value = process.env.SESSION_SECRET;

  if (!value) {
    throw new Error("SESSION_SECRET is not set");
  }

  return value;
}

export function signSession(sub: string, email: string): string {
  const payload: SessionPayload = {
    sub,
    email,
    exp: Math.floor(Date.now() / 1000) + WEEK_IN_SECONDS,
  };
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret()).update(body).digest("base64url");

  return `${body}.${signature}`;
}

export function readSession(token: string): SessionPayload {
  const [body, signature] = token.split(".");

  if (!body || !signature) {
    throw new UnauthorizedError("Ongeldige sessie.");
  }

  const expected = createHmac("sha256", secret()).update(body).digest("base64url");
  const actualBuffer = Buffer.from(signature);
  const expectedBuffer = Buffer.from(expected);

  if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) {
    throw new UnauthorizedError("Ongeldige sessie.");
  }

  const payload = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as SessionPayload;

  if (!payload.sub || !payload.email || payload.exp < Math.floor(Date.now() / 1000)) {
    throw new UnauthorizedError("Ongeldige sessie.");
  }

  return payload;
}
