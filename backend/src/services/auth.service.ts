import { NotFoundError, UnauthorizedError } from "../errors";
import { AuthRepository, type Account } from "../repositories/auth.repository";
import { initials } from "./initials";

export type SessionUser = {
  id: number;
  playerId: number;
  email: string;
  name: string;
  initials: string;
  team: string;
  notifications: boolean;
  language: string;
};

function toSessionUser(account: Account): SessionUser {
  return {
    id: Number(account.playerId),
    playerId: Number(account.playerId),
    email: account.email,
    name: account.name,
    initials: initials(account.name),
    team: account.team,
    notifications: account.notifications,
    language: account.language,
  };
}

export class AuthService {
  constructor(private readonly accounts = new AuthRepository()) {}

  async login(email: string, password: string): Promise<{ userId: string; user: SessionUser }> {
    const account = await this.accounts.login(email.trim(), password);

    if (!account) {
      throw new UnauthorizedError("E-mail of wachtwoord is onjuist.");
    }

    return { userId: account.userId, user: toSessionUser(account) };
  }

  async me(userId: string, email: string): Promise<SessionUser> {
    const account = await this.accounts.me(userId, email);

    if (!account) {
      throw new NotFoundError("Account niet gevonden.");
    }

    return toSessionUser(account);
  }
}
