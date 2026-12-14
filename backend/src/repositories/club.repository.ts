import { getPool } from "../db";

export type Club = {
  name: string;
  initials: string;
};

export class ClubRepository {
  async get(): Promise<Club | null> {
    const result = await getPool().query<Club>("select name, initials from clubs order by id limit 1");

    return result.rows[0] ?? null;
  }
}
