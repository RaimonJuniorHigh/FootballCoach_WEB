import { NotFoundError } from "../errors";
import { ClubRepository } from "../repositories/club.repository";

export class ClubService {
  constructor(private readonly clubs = new ClubRepository()) {}

  async get() {
    const club = await this.clubs.get();

    if (!club) {
      throw new NotFoundError("Club niet gevonden.");
    }

    return club;
  }
}
