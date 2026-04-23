import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import {
  Address,
  AddressSchema,
} from '../../shared/schema/embedded/address.schema';
import { TypeClient } from '../../shared/enum/type-client.enum';

@Schema({ versionKey: false })
export class Client {
  @Prop()
  _id: Types.ObjectId;

  @Prop({ unique: true })
  code: string;

  @Prop({ unique: true })
  email: string;

  @Prop()
  image: string;

  @Prop()
  name: string;

  @Prop({ type: String, enum: TypeClient })
  type: TypeClient;

  @Prop()
  telephone: string;

  @Prop({ type: AddressSchema })
  address: Address;
}

export const ClientSchema = SchemaFactory.createForClass(Client);
