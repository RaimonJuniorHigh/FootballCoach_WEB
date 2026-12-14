import { NotFoundError } from "../errors";
import { PlayerRepository, type PlayerRow } from "../repositories/player.repository";
import { initials } from "./initials";

export type PlayerSummary = {
  id: number;
  name: string;
  initials: string;
  number: number | null;
  position: string;
  age: number | null;
};

export type PlayerProfile = PlayerSummary & {
  stats: {
    matches: number;
    goals: number;
    assists: number;
    yellowCards: number;
    redCards: number;
  };
};

function summary(row: PlayerRow): PlayerSummary {
  return {
    id: Number(row.id),
    name: row.name,
    initials: initials(row.name),
    number: row.number,
    position: row.position,
    age: row.age,
  };
}

export class PlayerService {
  constructor(private readonly players = new PlayerRepository()) {}

  async list(userId: string): Promise<PlayerSummary[]> {
    const rows = await this.players.list(userId);

    return rows.map(summary);
  }

  async get(userId: string, playerId: number): Promise<PlayerProfile> {
    const row = await this.players.find(userId, playerId);

    if (!row) {
      throw new NotFoundError("Speler niet gevonden.");
    }

    return {
      ...summary(row),
      stats: {
        matches: row.matches,
        goals: row.goals,
        assists: row.assists,
        yellowCards: row.yellowCards,
        redCards: row.redCards,
      },
    };
  }
}
