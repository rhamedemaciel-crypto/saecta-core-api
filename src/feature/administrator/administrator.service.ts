import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { DeleteResult, Types, UpdateWriteOpResult } from 'mongoose';
import { plainToInstance } from 'class-transformer';
import Fs from 'node:fs';
import { Administrator } from './administrator.schema';
import { FileDTO } from '../../shared/dto/file.dto';
import AdministratorResource from './administrator.resource';
import GoogleStorage from '../../shared/google/storage.google';
import DataEncryption from '../../config/security/data-encryption.security';
import AdministratorDTO from './dto/administrator.dto';

@Injectable()
export class AdministratorService {
  constructor(
    private readonly adminResource: AdministratorResource,
    private readonly googleStorage: GoogleStorage,
    private readonly dataEncryption: DataEncryption,
  ) {}

  public async create(
    file: Express.Multer.File,
    admin: Administrator,
  ): Promise<Administrator | null> {
    if (file) {
      await this.googleStorage.upload(
        'PROFILE',
        new FileDTO(Fs.readFileSync(file.path), file),
      );
      admin.image = `PROFILE/${file.filename}`;
    }
    admin.code = randomUUID().split('-')[2].toUpperCase();
    admin = this.dataEncryption.encryptPassword(admin);
    return await this.adminResource.add(admin);
  }

  public async update(
    file: Express.Multer.File,
    admin: Administrator,
  ): Promise<UpdateWriteOpResult> {
    const adminToUpdate = await this.adminResource.findById(admin._id);

    if (file) {
      if (adminToUpdate?.image)
        await this.googleStorage.delete(adminToUpdate.image);
      await this.googleStorage.upload(
        'PROFILE',
        new FileDTO(Fs.readFileSync(file.path), file),
      );
      admin.image = `PROFILE/${file.filename}`;
    }
    return await this.adminResource.merge(admin);
  }

  public async delete(id: Types.ObjectId): Promise<DeleteResult> {
    const adminToRemove = await this.adminResource.findById(id);
    if (adminToRemove?.image)
      await this.googleStorage.delete(adminToRemove.image);
    return await this.adminResource.remove(id);
  }

  public async findById(id: Types.ObjectId): Promise<AdministratorDTO | null> {
    const response = await this.adminResource.findById(id);

    if (response !== null && response.image) {
      response.image = String(
        await this.googleStorage.getSignedUrl(response.image),
      );
    }

    const result = plainToInstance(AdministratorDTO, response, {
      excludeExtraneousValues: true,
    });

    return result;
  }
}
