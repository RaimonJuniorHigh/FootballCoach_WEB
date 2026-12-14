import { getPool } from "../db";
import { withPlayer } from "./context";

export type Account = {
  userId: string;
  playerId: number;
  email: string;
  name: string;
  team: string;
  notifications: boolean;
  language: string;
};

type AccountRow = {
  userId: string;
  playerId: number;
  email: string;
  name: string;
  team: string;
  notifications: boolean | null;
  language: string | null;
};

function toAccount(row: AccountRow): Account {
  return {
    userId: row.userId,
    playerId: row.playerId,
    email: row.email,
    name: row.name,
    team: row.team,
    notifications: row.notifications ?? true,
    language: row.language ?? "nl",
  };
}

export class AuthRepository {
  async login(email: string, password: string): Promise<Account | null> {
    const result = await getPool().query<AccountRow>(
      `select u.id as "userId",
              p.id as "playerId",
              u.email,
              p.name,
              t.name as team,
              pr.notifications,
              pr.language
       from auth.users u
       join players p on p.account_id = u.id
       join teams t on t.id = p.team_id
       left join profiles pr on pr.user_id = u.id
       where lower(u.email) = lower($1)
         and u.password_hash = crypt($2, u.password_hash)`,
      [email, password],
    );
    const row = result.rows[0];

    return row ? toAccount(row) : null;
  }

  me(userId: string, email: string): Promise<Account | null> {
    return withPlayer(userId, async (client) => {
      const result = await client.query<AccountRow>(
        `select $1::uuid as "userId",
                p.id as "playerId",
                $2::text as email,
                p.name,
                t.name as team,
                pr.notifications,
                pr.language
         from players p
         join teams t on t.id = p.team_id
         left join profiles pr on pr.user_id = p.account_id
         where p.account_id = auth.uid()`,
        [userId, email],
      );
      const row = result.rows[0];

      return row ? toAccount(row) : null;
    });
  }
}
