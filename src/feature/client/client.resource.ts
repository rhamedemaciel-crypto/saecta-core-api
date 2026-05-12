import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeleteResult, Model, Types, UpdateWriteOpResult } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import { Client } from './client.schema';

@Injectable()
export default class ClientResource {
  constructor(
    @InjectModel(Collections.CLIENT)
    private readonly clientModel: Model<Client>,
  ) {}

  public async add(client: Client): Promise<Client | null> {
    try {
      return await this.clientModel.create(client);
    } catch (err) {
      console.log(err);
      return null;
    }
  }

  public async merge(client: Client): Promise<UpdateWriteOpResult> {
    return await this.clientModel.updateOne({ _id: client._id }, client).exec();
  }

  public async remove(id: Types.ObjectId): Promise<DeleteResult> {
    return await this.clientModel.deleteOne({ _id: id }).exec();
  }

  public async findById(id: Types.ObjectId): Promise<Client | null> {
    return await this.clientModel.findById(id).lean();
  }

  public async findAll(): Promise<Client[]> {
    return await this.clientModel.find().lean();
  }

  public async findByParameters(parameters: object): Promise<Client[]> {
    return await this.clientModel.find(parameters).exec();
  }
}
