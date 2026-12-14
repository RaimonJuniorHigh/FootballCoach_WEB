import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../errors";
import { signSession } from "../session";
import { AuthService } from "../services/auth.service";
import { readCaller } from "./bearer";

export class AuthController {
  constructor(private readonly auth = new AuthService()) {}

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const email = readText(req.body?.email, "Vul je e-mail en wachtwoord in.");
      const password = readText(req.body?.password, "Vul je e-mail en wachtwoord in.");
      const result = await this.auth.login(email, password);
      const token = signSession(result.userId, result.user.email);

      res.status(200).json({ data: { token, user: result.user } });
    } catch (error) {
      next(error);
    }
  };

  me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const caller = readCaller(req);
      const user = await this.auth.me(caller.userId, caller.email);

      res.status(200).json({ data: user });
    } catch (error) {
      next(error);
    }
  };
}

function readText(value: unknown, message: string): string {
  if (typeof value !== "string" || value.trim() === "") {
    throw new HttpError(message, 400);
  }

  return value;
}
