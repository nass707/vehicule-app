import { Injectable, BadRequestException } from '@nestjs/common';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareRepository } from './phare.repository';

@Injectable()
export class PhareService {
  constructor(
    private readonly phareRepository: PhareRepository,
    private readonly generateurService: GenerateurService,
  ) {}

  turnOn(): string {
    if (!this.generateurService.hasPower()) {
      throw new BadRequestException(
        'Impossible d\'allumer les phares : le générateur doit produire de l\'électricité.',
      );
    }
    return this.phareRepository.turnOn();
  }

  getStatus(): string {
    return this.phareRepository.getStatus();
  }
}
