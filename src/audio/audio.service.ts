import { Injectable, BadRequestException } from '@nestjs/common';
import { GenerateurService } from '../generateur/generateur.service';
import { AudioRepository } from './audio.repository';

@Injectable()
export class AudioService {
  constructor(
    private readonly audioRepository: AudioRepository,
    private readonly generateurService: GenerateurService,
  ) {}

  playMusic(): string {
    if (!this.generateurService.hasPower()) {
      throw new BadRequestException(
        'Impossible de jouer de la musique : le générateur doit produire de l\'électricité.',
      );
    }
    return this.audioRepository.playMusic();
  }

  getStatus(): string {
    return this.audioRepository.getStatus();
  }
}
