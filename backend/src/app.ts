import express, { type ErrorRequestHandler, type Express } from "express";
import { AuthController } from "./controllers/auth.controller";
import { ClubController } from "./controllers/club.controller";
import { PlayerController } from "./controllers/player.controller";
import { TrainingController } from "./controllers/training.controller";
import { HttpError } from "./errors";

type CreateAppOptions = {
  checkDatabase?: () => Promise<void>;
};

export function createApp(options: CreateAppOptions = {}): Express {
  const app = express();
  const auth = new AuthController();
  const players = new PlayerController();
  const trainings = new TrainingController();
  const clubs = new ClubController();

  app.use(express.json());

  app.get("/health", async (_req, res) => {
    if (!options.checkDatabase) {
      res.status(200).json({ status: "ok" });
      return;
    }

    try {
      await options.checkDatabase();
      res.status(200).json({ status: "ok", database: "connected" });
    } catch {
      res.status(503).json({ status: "error", database: "unavailable" });
    }
  });

  app.get("/club", clubs.get);
  app.post("/auth/login", auth.login);
  app.get("/auth/me", auth.me);
  app.get("/players", players.list);
  app.get("/players/:id", players.get);
  app.get("/trainings", trainings.list);

  const handleError: ErrorRequestHandler = (error, _req, res, _next) => {
    if (error instanceof HttpError) {
      res.status(error.status).json({ status: "error", message: error.message });
      return;
    }

    console.error(error);
    res.status(500).json({ status: "error", message: "Er ging iets mis." });
  };

  app.use(handleError);

  return app;
}
