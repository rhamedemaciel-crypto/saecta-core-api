import { Controller, Post, Body, Res, HttpStatus } from '@nestjs/common';
import { Response } from 'express';
import { SinginService } from './singin.service';
import SingInDTO from './dto/singin.dto';

@Controller('singin')
export class SinginController {
  constructor(private readonly singInService: SinginService) {}

  @Post()
  async singIn(@Body() singIn: SingInDTO, @Res() resp: Response) {
    const result = await this.singInService.toEnter(singIn);

    return resp
      .status(result !== null ? HttpStatus.OK : HttpStatus.FORBIDDEN)
      .send(result !== null ? result : null);
  }
}
