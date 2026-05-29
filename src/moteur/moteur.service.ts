import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private readonly moteurRepository: MoteurRepository) {}

  start(): string {
    return this.moteurRepository.start();
  }

  getStatus(): string {
    return this.moteurRepository.getStatus();
  }

  isRunning(): boolean {
    return this.moteurRepository.isRunning();
  }
}
