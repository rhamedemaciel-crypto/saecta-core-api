import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Unit } from '../unit/unit.schema';
import { Collections } from '../../shared/constant/collections.enum';
import { Period } from '../../shared/enum/period.enum';

@Schema({ versionKey: false })
export class Class {
  @Prop()
  _id: Types.ObjectId;

  @Prop({ unique: true })
  code: string;

  @Prop()
  schoolYear: number;

  @Prop()
  name: string;

  @Prop({ type: String, enum: Period })
  period: Period;

  @Prop()
  series: [];

  @Prop({ type: Types.ObjectId, ref: Collections.UNIT })
  unit: Unit;
}

export const ClassSchema = SchemaFactory.createForClass(Class);
