import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeleteResult, Model, Types, UpdateWriteOpResult } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import { Administrator } from './administrator.schema';

@Injectable()
export default class AdministratorResource {
  constructor(
    @InjectModel(Collections.ADMIN)
    private readonly adminModel: Model<Administrator>,
  ) {}

  public async add(admin: Administrator): Promise<Administrator | null> {
    try {
      return await this.adminModel.create(admin);
    } catch {
      return null;
    }
  }

  public async merge(admin: Administrator): Promise<UpdateWriteOpResult> {
    return await this.adminModel.updateOne({ _id: admin._id }, admin).exec();
  }

  public async remove(id: Types.ObjectId): Promise<DeleteResult> {
    return await this.adminModel.deleteOne({ _id: id }).exec();
  }

  public async findById(id: Types.ObjectId): Promise<Administrator | null> {
    return await this.adminModel.findById(id).lean();
  }

  public async findAll(): Promise<Administrator[]> {
    return await this.adminModel.find().exec();
  }

  public async findByParameters(parameters: object): Promise<Administrator[]> {
    return await this.adminModel.find(parameters).exec();
  }
}
