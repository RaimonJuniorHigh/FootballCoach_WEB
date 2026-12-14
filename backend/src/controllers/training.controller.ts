import type { NextFunction, Request, Response } from "express";
import { TrainingService } from "../services/training.service";
import { readCaller } from "./bearer";

export class TrainingController {
  constructor(private readonly trainings = new TrainingService()) {}

  list = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const caller = readCaller(req);
      const data = await this.trainings.list(caller.userId);

      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}
