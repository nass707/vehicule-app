import { Injectable } from '@nestjs/common';

@Injectable()
export class MoteurRepository {
  private running = false;

  start(): string {
    this.running = true;
    return 'Moteur démarré : le moteur tourne et produit de la force mécanique.';
  }

  getStatus(): string {
    return this.running
      ? 'Moteur en marche — prêt à alimenter le générateur.'
      : 'Moteur arrêté — le véhicule ne peut pas fonctionner.';
  }

  isRunning(): boolean {
    return this.running;
  }
}
