import { Module } from '@nestjs/common';
import { GenerateurModule } from '../generateur/generateur.module';
import { PhareController } from './phare.controller';
import { PhareService } from './phare.service';
import { PhareRepository } from './phare.repository';

@Module({
  imports: [GenerateurModule],
  controllers: [PhareController],
  providers: [PhareRepository, PhareService],
  exports: [PhareRepository, PhareService],
})
export class PhareModule {}
