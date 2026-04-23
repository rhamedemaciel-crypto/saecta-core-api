import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';

@Schema({ versionKey: false, _id: false })
export class Option {
  @Prop()
  code: string;

  @Prop()
  text: string;

  @Prop()
  isCorrect: boolean;
}

export const OptionSchema = SchemaFactory.createForClass(Option);
