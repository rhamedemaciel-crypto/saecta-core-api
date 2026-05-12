import { Injectable } from '@nestjs/common';
import { DeleteResult, Types, UpdateWriteOpResult } from 'mongoose';
import Fs from 'node:fs';
import { Client } from './client.schema';
import { FileDTO } from '../../shared/dto/file.dto';
import ClientResource from './client.resource';
import GoogleStorage from '../../shared/google/storage.google';

@Injectable()
export class ClientService {
  constructor(
    private readonly clientResource: ClientResource,
    private readonly googleStorage: GoogleStorage,
  ) {}

  public async create(
    file: Express.Multer.File,
    client: Client,
  ): Promise<Client | null> {
    if (file) {
      await this.googleStorage.upload(
        'CLIENT',
        new FileDTO(Fs.readFileSync(file.path), file),
      );
      client.image = `CLIENT/${file.filename}`;
    }
    if (typeof client.address === 'string')
      client.address = JSON.parse(client.address);

    return await this.clientResource.add(client);
  }

  public async update(
    file: Express.Multer.File,
    client: Client,
  ): Promise<UpdateWriteOpResult> {
    const clientToUpdate = await this.clientResource.findById(client._id);

    if (file) {
      if (clientToUpdate?.image)
        await this.googleStorage.delete(clientToUpdate.image);
      await this.googleStorage.upload(
        'CLIENT',
        new FileDTO(Fs.readFileSync(file.path), file),
      );
      client.image = `CLIENT/${file.filename}`;
    }
    if (typeof client.address === 'string')
      client.address = JSON.parse(client.address);
    return await this.clientResource.merge(client);
  }

  public async delete(id: Types.ObjectId): Promise<DeleteResult> {
    const clientToRemove = await this.clientResource.findById(id);
    if (clientToRemove?.image)
      await this.googleStorage.delete(clientToRemove.image);
    return await this.clientResource.remove(id);
  }

  public async findById(id: Types.ObjectId): Promise<Client | null> {
    const response = await this.clientResource.findById(id);

    if (response !== null && response.image) {
      response.image = String(
        await this.googleStorage.getSignedUrl(response.image),
      );
    }

    return response;
  }

  public async findAll(): Promise<any[]> {
    const clients = await this.clientResource.findAll();

    return Promise.all(
      clients.map(async (client) => {
        const imageUrl = await this.googleStorage.getSignedUrl(client.image);
        return {
          _id: client._id,
          name: client.name,
          image: imageUrl,
        };
      }),
    );
  }
}
