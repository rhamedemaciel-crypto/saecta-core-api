import { Injectable } from '@nestjs/common';
import { DeleteResult, Types, UpdateWriteOpResult } from 'mongoose';
import { Skill } from './skill.schema';
import SkillResource from './skill.resource';
import { SubjectService } from '../subject/subject.service';

@Injectable()
export class SkillService {
  constructor(
    private readonly skillResource: SkillResource,
    private readonly subjectService: SubjectService,
  ) {}

  public async create(skill: Skill): Promise<Skill | null> {
    skill.subject = (await this.subjectService.findById(skill.subject._id))
      ?._id as any;
    return await this.skillResource.add(skill);
  }

  public async update(skill: Skill): Promise<UpdateWriteOpResult> {
    return await this.skillResource.merge(skill);
  }

  public async delete(id: Types.ObjectId): Promise<DeleteResult> {
    return await this.skillResource.remove(id);
  }

  public async findById(id: Types.ObjectId): Promise<Skill | null> {
    return await this.skillResource.findById(id);
  }

  public async findBySubject(id: Types.ObjectId): Promise<Skill[] | null> {
    return await this.skillResource.findByParameters({
      subject: new Types.ObjectId(id),
    });
  }
}
