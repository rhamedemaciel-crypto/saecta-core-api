import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import { Collections } from '../../shared/constant/collections.enum';
import { Client } from '../client/client.schema';

@Schema({ versionKey: false })
export class Test {
  @Prop()
  _id: Types.ObjectId;

  @Prop()
  title: string;

  @Prop()
  year: number;

  @Prop()
  description: string;

  @Prop()
  status: string;

  @Prop({ type: Types.ObjectId, ref: Collections.CLIENT })
  client: Client;
}

export const TestSchema = SchemaFactory.createForClass(Test);
