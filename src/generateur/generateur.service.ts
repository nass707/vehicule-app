import { Injectable, BadRequestException } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurRepository } from './generateur.repository';

@Injectable()
export class GenerateurService {
  constructor(
    private readonly generateurRepository: GenerateurRepository,
    private readonly moteurService: MoteurService,
  ) {}

  generatePower(): string {
    if (!this.moteurService.isRunning()) {
      throw new BadRequestException(
        'Impossible de générer de l\'électricité : le moteur doit être démarré en premier.',
      );
    }
    return this.generateurRepository.generatePower();
  }

  hasPower(): boolean {
    return this.generateurRepository.hasPower();
  }
}
