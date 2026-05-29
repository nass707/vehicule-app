import { Injectable } from '@nestjs/common';

@Injectable()
export class AudioRepository {
  private isPlaying = false;

  playMusic(): string {
    this.isPlaying = true;
    return 'Système audio actif : musique en cours de lecture.';
  }

  getStatus(): string {
    return this.isPlaying ? 'Musique en lecture' : 'Système audio inactif';
  }
}
