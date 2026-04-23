import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Sex } from '../../shared/enum/sex.enum';

@Schema()
export class Student {
  @Prop()
  nationality: string;

  @Prop()
  birthDate: Date;

  @Prop({ type: String, enum: Sex })
  sex: Sex;
}

export const StudentShema = SchemaFactory.createForClass(Student);
