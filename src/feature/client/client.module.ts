import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientSchema } from './client.schema';
import { Collections } from '../../shared/constant/collections.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.CLIENT, schema: ClientSchema },
    ]),
  ],
})
export class ClientModule {}
