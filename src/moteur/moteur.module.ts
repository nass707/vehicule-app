import { Global, Module } from '@nestjs/common';
import { MoteurController } from './moteur.controller';
import { MoteurService } from './moteur.service';
import { MoteurRepository } from './moteur.repository';

/**
 * Module global : MoteurService est disponible dans toute l'application
 * sans avoir à importer MoteurModule dans chaque module consommateur.
 */
@Global()
@Module({
  controllers: [MoteurController],
  providers: [MoteurRepository, MoteurService],
  exports: [MoteurRepository, MoteurService],
})
export class MoteurModule {}
