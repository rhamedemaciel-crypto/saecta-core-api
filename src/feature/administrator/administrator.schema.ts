import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Level } from '../../shared/enum/access-level.enum';

@Schema()
export class Administrator {
  @Prop({ type: String, enum: Level })
  level: Level;
}

export const AdministratorSchema = SchemaFactory.createForClass(Administrator);
