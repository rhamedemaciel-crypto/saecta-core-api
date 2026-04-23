import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Administrator } from '../../../../feature/administrator/administrator.schema';
import { Broker } from '../../../../feature/broker/broker.schema';
import { Student } from '../../../../feature/student/student.schema';

@Schema({ discriminatorKey: 'type', versionKey: false })
export class Person {
  @Prop()
  image: string;

  @Prop()
  email: string;

  @Prop()
  code: string;

  @Prop()
  name: string;

  @Prop()
  password: string;

  @Prop({ type: String, enum: [Administrator.name, Broker.name, Student.name] })
  type: string;
}

export const PersonSchema = SchemaFactory.createForClass(Person);
