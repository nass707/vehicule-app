import { Injectable } from '@nestjs/common';

export interface OperationResult {
  moteur: string;
  generateur: string;
  phare: string;
  audio: string;
}

@Injectable()
export class VehiculeRepository {
  operate(results: OperationResult): string {
    return [
      '=== Fonctionnement du véhicule ===',
      `1. Moteur    : ${results.moteur}`,
      `2. Générateur: ${results.generateur}`,
      `3. Phares    : ${results.phare}`,
      `4. Audio     : ${results.audio}`,
      '=== Véhicule opérationnel ===',
    ].join('\n');
  }
}
