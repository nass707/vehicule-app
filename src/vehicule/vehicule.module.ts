import { Module } from '@nestjs/common';
import { GenerateurModule } from '../generateur/generateur.module';
import { PhareModule } from '../phare/phare.module';
import { AudioModule } from '../audio/audio.module';
import { VehiculeController } from './vehicule.controller';
import { VehiculeService } from './vehicule.service';
import { VehiculeRepository } from './vehicule.repository';

/**
 * Module principal : importe les modules exportés et orchestre
 * le fonctionnement coordonné du véhicule.
 * MoteurModule est global, donc MoteurService est injecté automatiquement.
 */
@Module({
  imports: [GenerateurModule, PhareModule, AudioModule],
  controllers: [VehiculeController],
  providers: [VehiculeRepository, VehiculeService],
})
export class VehiculeModule {}
