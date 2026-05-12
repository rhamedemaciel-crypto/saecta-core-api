import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeleteResult, Model, Types, UpdateWriteOpResult } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import { Subject } from './subject.schema';

@Injectable()
export default class SubjectResource {
  constructor(
    @InjectModel(Collections.SUBJECT)
    private readonly subjectModel: Model<Subject>,
  ) {}

  public async add(subject: Subject): Promise<Subject | null> {
    try {
      return await this.subjectModel.create(subject);
    } catch (err) {
      console.log(err);

      return null;
    }
  }

  public async merge(subject: Subject): Promise<UpdateWriteOpResult> {
    return await this.subjectModel
      .updateOne({ _id: subject._id }, subject)
      .exec();
  }

  public async remove(id: Types.ObjectId): Promise<DeleteResult> {
    return await this.subjectModel.deleteOne({ _id: id }).exec();
  }

  public async findById(id: Types.ObjectId): Promise<Subject | null> {
    return await this.subjectModel.findById(id).lean();
  }

  public async findAll(): Promise<Subject[]> {
    return await this.subjectModel.find().lean();
  }

  public async findByParameters(parameters: object): Promise<Subject[]> {
    return await this.subjectModel.find(parameters).exec();
  }
}
