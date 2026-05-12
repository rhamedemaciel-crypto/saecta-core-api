import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  UseGuards,
  Body,
  Res,
  Param,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import AccessRoute from '../../config/security/access-route.security';
import { Subject } from './subject.schema';
import { SubjectService } from './subject.service';

UseGuards(AccessRoute);
@Controller('subject')
export class SubjectController {
  constructor(private readonly subjectServive: SubjectService) {}
  @Post()
  public async add(@Body() body: Subject, @Res() resp: Response) {
    const response = await this.subjectServive.create(body);

    return resp
      .status(
        response !== null
          ? HttpStatus.CREATED
          : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send(response !== null ? response : null);
  }

  @Put()
  public async update(@Body() body: Subject, @Res() resp: Response) {
    const response = await this.subjectServive.update(body);

    return resp
      .status(
        response !== null ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send();
  }

  @Delete(':id')
  public async delete(@Param() params: any, @Res() resp: Response) {
    await this.subjectServive.delete(params.id);
    return resp.status(HttpStatus.OK).send();
  }

  @Get(':id')
  public async getById(@Param() params: any, @Res() resp: Response) {
    const response = await this.subjectServive.findById(params.id);
    return resp
      .status(response !== null ? HttpStatus.OK : HttpStatus.NOT_FOUND)
      .send(response !== null ? response : null);
  }

  @Get()
  public async getAll(@Res() resp: Response) {
    const response = await this.subjectServive.findAll();
    return resp.status(HttpStatus.OK).send(response);
  }
}
