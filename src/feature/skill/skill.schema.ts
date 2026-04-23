import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import { Subject } from '../subject/subject.schema';

@Schema({ versionKey: false })
export class Skill {
  @Prop()
  _id: Types.ObjectId;

  @Prop({ unique: true })
  code: string;

  @Prop()
  title: string;

  @Prop()
  descriptor: string;

  @Prop({ type: Types.ObjectId, ref: Collections.SUBJECT })
  subject: Subject;
}

export const SkillSchema = SchemaFactory.createForClass(Skill);
