import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';

@Schema({ versionKey: false, _id: false })
export class Address {
  @Prop()
  cep: string;

  @Prop()
  uf: string;

  @Prop()
  city: string;

  @Prop()
  district: string;

  @Prop()
  street: string;

  @Prop()
  numbering: number;

  @Prop()
  complement: string;
}

export const AddressSchema = SchemaFactory.createForClass(Address);
