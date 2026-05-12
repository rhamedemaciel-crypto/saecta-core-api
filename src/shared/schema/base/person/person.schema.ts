import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';

@Schema({ discriminatorKey: 'type', versionKey: false })
export class Person {
  _id: Types.ObjectId;

  @Prop()
  image: string;

  @Prop()
  email: string;

  @Prop({ unique: true })
  code: string;

  @Prop()
  name: string;

  @Prop()
  password: string;
}

export const PersonSchema = SchemaFactory.createForClass(Person);
