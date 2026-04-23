import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Types } from 'mongoose';
import {
  Address,
  AddressSchema,
} from '../../shared/schema/embedded/address.schema';
import { Client } from '../client/client.schema';
import { Collections } from '../../shared/constant/collections.enum';
import {
  Identifier,
  IdentifierSchema,
} from '../../shared/schema/embedded/identifier.schema';

@Schema({ versionKey: false })
export class Unit {
  _id: Types.ObjectId;

  @Prop({ type: IdentifierSchema })
  identifier: Identifier;

  @Prop()
  name: string;

  @Prop()
  description: string;

  @Prop({ type: AddressSchema })
  address: Address;

  @Prop({ type: Types.ObjectId, ref: Collections.CLIENT })
  client: Client;
}

export const UnitSchema = SchemaFactory.createForClass(Unit);
