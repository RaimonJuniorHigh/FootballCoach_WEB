import { TrainingRepository } from "../repositories/training.repository";

export class TrainingService {
  constructor(private readonly trainings = new TrainingRepository()) {}

  list(userId: string) {
    return this.trainings.list(userId);
  }
}
