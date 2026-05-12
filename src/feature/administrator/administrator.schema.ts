import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Level } from '../../shared/enum/access-level.enum';
import { Person } from '../../shared/schema/base/person/person.schema';

@Schema({ versionKey: false })
export class Administrator extends Person {
  @Prop({ type: String, enum: Level })
  level: Level;
}

export const AdministratorSchema = SchemaFactory.createForClass(Administrator);
