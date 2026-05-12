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
import { Administrator } from './administrator.schema';
import UploadConfig from '../../config/upload/upload.config';
import { AdministratorService } from './administrator.service';

@UseGuards(AccessRoute)
@Controller('admin')
export class AdministratorController {
  constructor(private readonly adminService: AdministratorService) {}
  @Post()
  @UseInterceptors(FileInterceptor('image', UploadConfig))
  public async add(
    @UploadedFile() file: Express.Multer.File,
    @Body() body: Administrator,
    @Res() resp: Response,
  ) {
    const response = await this.adminService.create(file, body);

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
    @Body() body: Administrator,
    @Res() resp: Response,
  ) {
    const response = await this.adminService.update(file, body);

    return resp
      .status(
        response !== null ? HttpStatus.OK : HttpStatus.INTERNAL_SERVER_ERROR,
      )
      .send();
  }

  @Delete(':id')
  public async delete(@Param() params: any, @Res() resp: Response) {
    await this.adminService.delete(params.id);
    return resp.status(HttpStatus.OK).send();
  }

  @Get(':id')
  public async getById(@Param() params: any, @Res() resp: Response) {
    const response = await this.adminService.findById(params.id);
    return resp
      .status(response !== null ? HttpStatus.OK : HttpStatus.NOT_FOUND)
      .send(response !== null ? response : null);
  }
}
