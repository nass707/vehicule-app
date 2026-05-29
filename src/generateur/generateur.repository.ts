import { Injectable } from '@nestjs/common';

@Injectable()
export class GenerateurRepository {
  private powerAvailable = false;

  generatePower(): string {
    this.powerAvailable = true;
    return "Générateur actif : l'alternateur produit de l'électricité pour alimenter les systèmes.";
  }

  hasPower(): boolean {
    return this.powerAvailable;
  }

  reset(): void {
    this.powerAvailable = false;
  }
}
