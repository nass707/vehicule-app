import { Controller, Get, Post } from '@nestjs/common';
import { MoteurService } from './moteur.service';

@Controller('moteur')
export class MoteurController {
  constructor(private readonly moteurService: MoteurService) {}

  @Post('start')
  start(): { message: string } {
    return { message: this.moteurService.start() };
  }

  @Get('status')
  getStatus(): { status: string } {
    return { status: this.moteurService.getStatus() };
  }
}
