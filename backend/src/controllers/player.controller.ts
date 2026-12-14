import type { NextFunction, Request, Response } from "express";
import { HttpError } from "../errors";
import { PlayerService } from "../services/player.service";
import { readCaller } from "./bearer";

export class PlayerController {
  constructor(private readonly players = new PlayerService()) {}

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const caller = readCaller(req);
      const data = await this.players.list(caller.userId);

      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };

  get = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const caller = readCaller(req);
      const id = readId(req.params.id);
      const data = await this.players.get(caller.userId, id);

      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}

function readId(value: string | undefined): number {
  const id = Number(value);

  if (value === undefined || !Number.isSafeInteger(id) || id < 1 || String(id) !== value) {
    throw new HttpError("Ongeldig id.", 400);
  }

  return id;
}
