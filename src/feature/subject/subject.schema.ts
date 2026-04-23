import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Modality } from '../../shared/enum/modality.enum';

@Schema({ versionKey: false })
export class Subject {
  @Prop()
  _id: Types.ObjectId;

  @Prop()
  name: string;

  @Prop({ type: String, enum: Modality })
  modality: Modality;
}

export const SubjectSchema = SchemaFactory.createForClass(Subject);
