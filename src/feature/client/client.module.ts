import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientSchema } from './client.schema';
import { Collections } from '../../shared/constant/collections.enum';
import { ClientController } from './client.controller';
import { ClientService } from './client.service';
import Token from '../../config/security/token.security';
import GoogleStorage from '../../shared/google/storage.google';
import ClientResource from './client.resource';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.CLIENT, schema: ClientSchema },
    ]),
  ],
  controllers: [ClientController],
  providers: [ClientService, Token, GoogleStorage, ClientResource],
  exports: [ClientService],
})
export class ClientModule {}
