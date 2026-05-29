import { Controller, Get, Post } from '@nestjs/common';
import { PhareService } from './phare.service';

@Controller('phare')
export class PhareController {
  constructor(private readonly phareService: PhareService) {}

  @Post('on')
  turnOn(): { message: string } {
    return { message: this.phareService.turnOn() };
  }

  @Get('status')
  getStatus(): { status: string } {
    return { status: this.phareService.getStatus() };
  }
}
