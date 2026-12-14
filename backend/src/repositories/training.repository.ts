import { withPlayer } from "./context";

export type TrainingRow = {
  id: number;
  title: string | null;
  focus: string | null;
  date: string;
  duration: number;
  players: number | null;
  status: string;
};

export class TrainingRepository {
  list(userId: string): Promise<TrainingRow[]> {
    return withPlayer(userId, async (client) => {
      const result = await client.query<TrainingRow>(
        `select id,
                title,
                focus,
                scheduled_on::text as date,
                duration_minutes as duration,
                headcount as players,
                status
         from trainings
         order by scheduled_on`,
      );

      return result.rows;
    });
  }
}
