import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { DeleteResult, Model, Types, UpdateWriteOpResult } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import { Skill } from './skill.schema';

Injectable();
export default class SkillResource {
  constructor(
    @InjectModel(Collections.SKILL)
    private readonly skillModel: Model<Skill>,
  ) {}

  public async add(skill: Skill): Promise<Skill | null> {
    try {
      return await this.skillModel.create(skill);
    } catch {
      return null;
    }
  }

  public async merge(skill: Skill): Promise<UpdateWriteOpResult> {
    return await this.skillModel.updateOne({ _id: skill._id }, skill).exec();
  }

  public async remove(id: Types.ObjectId): Promise<DeleteResult> {
    return await this.skillModel.deleteOne({ _id: id }).exec();
  }

  public async findById(id: Types.ObjectId): Promise<Skill | null> {
    return await this.skillModel
      .findById(id)
      .populate({ path: 'subject', model: Collections.SUBJECT })
      .lean();
  }

  public async findAll(): Promise<Skill[]> {
    return await this.skillModel.find().exec();
  }

  public async findByParameters(parameters: object): Promise<Skill[]> {
    return await this.skillModel.find(parameters).exec();
  }
}
