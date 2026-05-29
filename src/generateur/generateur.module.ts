import { Module } from '@nestjs/common';
import { GenerateurController } from './generateur.controller';
import { GenerateurService } from './generateur.service';
import { GenerateurRepository } from './generateur.repository';

/**
 * Visibilité au niveau du module : GenerateurService est exporté
 * pour être consommé par PhareModule et AudioModule via imports.
 */
@Module({
  controllers: [GenerateurController],
  providers: [GenerateurRepository, GenerateurService],
  exports: [GenerateurRepository, GenerateurService],
})
export class GenerateurModule {}
