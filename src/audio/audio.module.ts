import { Module } from '@nestjs/common';
import { GenerateurModule } from '../generateur/generateur.module';
import { AudioController } from './audio.controller';
import { AudioService } from './audio.service';
import { AudioRepository } from './audio.repository';

@Module({
  imports: [GenerateurModule],
  controllers: [AudioController],
  providers: [AudioRepository, AudioService],
  exports: [AudioRepository, AudioService],
})
export class AudioModule {}
