import type { NextFunction, Request, Response } from "express";
import { ClubService } from "../services/club.service";

export class ClubController {
  constructor(private readonly clubs = new ClubService()) {}

  get = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const data = await this.clubs.get();

      res.status(200).json({ data });
    } catch (error) {
      next(error);
    }
  };
}
