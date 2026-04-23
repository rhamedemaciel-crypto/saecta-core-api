import { Schema, SchemaFactory, Prop } from '@nestjs/mongoose';
import { Client } from '../client/client.schema';
import { Collections } from '../../shared/constant/collections.enum';
import { Types } from 'mongoose';

@Schema()
export class Broker {
  @Prop({ type: [{ type: Types.ObjectId, ref: Collections.CLIENT }] })
  clients: Client[];
}

export const BrokerSchema = SchemaFactory.createForClass(Broker);
