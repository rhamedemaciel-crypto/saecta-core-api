import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import {
  Option,
  OptionSchema,
} from '../../shared/schema/embedded/option.schema';
import { ThematicArea } from '../thematic-area/thematic-area.schema';
import { Skill } from '../skill/skill.schema';
import { QuestionType } from '../../shared/enum/question-type.enum';
import { QuestionLevel } from '../../shared/enum/question-level.enum';

@Schema({ versionKey: false })
export class Question {
  @Prop()
  _id: Types.ObjectId;

  @Prop({ type: String, enum: QuestionType })
  type: QuestionType;

  @Prop()
  stem: string;

  @Prop()
  weight: number;

  @Prop({ type: String, enum: QuestionLevel })
  level: QuestionLevel;

  @Prop({ type: [OptionSchema] })
  options: Option[];

  @Prop({ type: Types.ObjectId, ref: Collections.THEMATIC_AREA })
  thematicArea: ThematicArea;

  @Prop({ type: [{ type: Types.ObjectId, ref: Collections.SKILL }] })
  skills: Skill[];
}

export const QuestionSchema = SchemaFactory.createForClass(Question);
