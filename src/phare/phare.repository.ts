import { Injectable } from '@nestjs/common';

@Injectable()
export class PhareRepository {
  private isOn = false;

  turnOn(): string {
    this.isOn = true;
    return 'Phares allumés : éclairage activé grâce à l\'électricité du générateur.';
  }

  getStatus(): string {
    return this.isOn ? 'Phares allumés' : 'Phares éteints';
  }
}
