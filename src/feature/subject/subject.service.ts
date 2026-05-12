import { Injectable } from '@nestjs/common';
import { DeleteResult, Types, UpdateWriteOpResult } from 'mongoose';
import { Subject } from './subject.schema';
import SubjectResource from './subject.resource';

@Injectable()
export class SubjectService {
  constructor(private readonly subjectResource: SubjectResource) {}

  public async create(subject: Subject): Promise<Subject | null> {
    return await this.subjectResource.add(subject);
  }

  public async update(subject: Subject): Promise<UpdateWriteOpResult> {
    return await this.subjectResource.merge(subject);
  }

  public async delete(id: Types.ObjectId): Promise<DeleteResult> {
    return await this.subjectResource.remove(id);
  }

  public async findById(id: Types.ObjectId): Promise<Subject | null> {
    return await this.subjectResource.findById(id);
  }

  public async findAll(): Promise<Subject[] | null> {
    return await this.subjectResource.findAll();
  }
}
