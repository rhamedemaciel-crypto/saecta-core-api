import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  UseGuards,
  UploadedFile,
  Body,
  Res,
  Param,
  HttpStatus,
} from '@nestjs/common';
import { Express, Response } from 'express';
import AccessRoute from '../../config/security/access-route.security';
import { Skill } from './skill.schema';
import { SkillService } from './skill.service';

@UseGuards(AccessRoute)
@Controller('skill')
export class SkillController {
  constructor(private readonly skillService: SkillService) {}
  @Post()
  public async add(@Body() body: Skill, @Res() resp: Response) {
    const response = await this.skillService.create(body);

    return resp
      .status(
        response !== null
          ? HttpStatus.CREATED
          : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send(response !== null ? response : null);
  }

  @Put()
  public async update(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: Skill,
    @Res() resp: Response,
  ) {
    const response = await this.skillService.update(body);

    return resp
      .status(
        response !== null ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send();
  }

  @Delete(':id')
  public async delete(@Param() params: any, @Res() resp: Response) {
    await this.skillService.delete(params.id);
    return resp.status(HttpStatus.OK).send();
  }

  @Get(':id')
  public async getById(@Param() params: any, @Res() resp: Response) {
    const response = await this.skillService.findById(params.id);
    return resp
      .status(response !== null ? HttpStatus.OK : HttpStatus.NOT_FOUND)
      .send(response !== null ? response : null);
  }

  @Get('skill-by-subject/:subjectId')
  public async getBySubject(@Param() params: any, @Res() resp: Response) {
    const response = await this.skillService.findBySubject(params.subjectId);

    return resp.status(HttpStatus.OK).send(response);
  }
}
