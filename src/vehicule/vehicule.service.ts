import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';
import { VehiculeRepository } from './vehicule.repository';

@Injectable()
export class VehiculeService {
  constructor(
    private readonly vehiculeRepository: VehiculeRepository,
    private readonly moteurService: MoteurService,
    private readonly generateurService: GenerateurService,
    private readonly phareService: PhareService,
    private readonly audioService: AudioService,
  ) {}

  operate(): string {
    const moteur = this.moteurService.start();
    const generateur = this.generateurService.generatePower();
    const phare = this.phareService.turnOn();
    const audio = this.audioService.playMusic();

    return this.vehiculeRepository.operate({
      moteur,
      generateur,
      phare,
      audio,
    });
  }
}
