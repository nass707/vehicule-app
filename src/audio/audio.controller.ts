import { Controller, Get, Post } from '@nestjs/common';
import { AudioService } from './audio.service';

@Controller('audio')
export class AudioController {
  constructor(private readonly audioService: AudioService) {}

  @Post('play')
  playMusic(): { message: string } {
    return { message: this.audioService.playMusic() };
  }

  @Get('status')
  getStatus(): { status: string } {
    return { status: this.audioService.getStatus() };
  }
}
