import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';

@Schema({ versionKey: false, _id: false })
export class Identifier {
  @Prop()
  name: string;

  @Prop()
  code: string;
}

export const IdentifierSchema = SchemaFactory.createForClass(Identifier);
