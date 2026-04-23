import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Test } from '../test/test.schema';
import { Collections } from '../../shared/constant/collections.enum';
import { Subject } from '../subject/subject.schema';

@Schema({ versionKey: false })
export class ThematicArea {
  @Prop()
  _id: Types.ObjectId;

  @Prop()
  title: string;

  @Prop()
  description: string;

  @Prop({ type: Types.ObjectId, ref: Collections.TEST })
  test: Test;

  @Prop({ type: [{ type: Types.ObjectId, ref: Collections.SUBJECT }] })
  subjects: Subject[];
}

export const ThematicAreaSchema = SchemaFactory.createForClass(ThematicArea);
