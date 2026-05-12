import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  UseGuards,
  UseInterceptors,
  UploadedFile,
  Body,
  Res,
  Param,
  HttpStatus,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { Express, Response } from 'express';
import AccessRoute from '../../config/security/access-route.security';
import { Client } from './client.schema';
import UploadConfig from '../../config/upload/upload.config';
import { ClientService } from './client.service';

@UseGuards(AccessRoute)
@Controller('client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @Post()
  @UseInterceptors(FileInterceptor('image', UploadConfig))
  public async add(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: Client,
    @Res() resp: Response,
  ) {
    const response = await this.clientService.create(file, body);

    return resp
      .status(
        response !== null
          ? HttpStatus.CREATED
          : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send(response !== null ? response : null);
  }

  @Put()
  @UseInterceptors(FileInterceptor('image', UploadConfig))
  public async update(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: Client,
    @Res() resp: Response,
  ) {
    const response = await this.clientService.update(file, body);

    return resp
      .status(
        response !== null ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send();
  }

  @Delete(':id')
  public async delete(@Param() params: any, @Res() resp: Response) {
    await this.clientService.delete(params.id);
    return resp.status(HttpStatus.OK).send();
  }

  @Get(':id')
  public async getById(@Param() params: any, @Res() resp: Response) {
    const response = await this.clientService.findById(params.id);
    return resp
      .status(response !== null ? HttpStatus.OK : HttpStatus.NOT_FOUND)
      .send(response !== null ? response : null);
  }

  @Get()
  public async getAll(@Param() params: any, @Res() resp: Response) {
    const response = await this.clientService.findAll();
    return resp.status(HttpStatus.OK).send(response);
  }
}
