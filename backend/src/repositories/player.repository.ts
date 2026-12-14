import { withPlayer } from "./context";

export type PlayerRow = {
  id: number;
  name: string;
  number: number | null;
  position: string;
  age: number | null;
  matches: number;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
};

const profileColumns = `id,
  name,
  shirt_number as number,
  position,
  age,
  matches,
  goals,
  assists,
  yellow_cards as "yellowCards",
  red_cards as "redCards"`;

export class PlayerRepository {
  list(userId: string): Promise<PlayerRow[]> {
    return withPlayer(userId, async (client) => {
      const result = await client.query<PlayerRow>(
        `select ${profileColumns} from player_profile order by number nulls last, name`,
      );

      return result.rows;
    });
  }

  find(userId: string, playerId: number): Promise<PlayerRow | null> {
    return withPlayer(userId, async (client) => {
      const result = await client.query<PlayerRow>(
        `select ${profileColumns} from player_profile where id = $1`,
        [playerId],
      );

      return result.rows[0] ?? null;
    });
  }
}
