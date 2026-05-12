import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SinginController } from './singin.controller';
import { SinginService } from './singin.service';
import { PersonService } from '../../shared/schema/base/person/person.service';
import { Collections } from '../../shared/constant/collections.enum';
import { PersonSchema } from '../../shared/schema/base/person/person.schema';
import DataEncryption from '../../config/security/data-encryption.security';
import Token from '../../config/security/token.security';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.PERSON, schema: PersonSchema },
    ]),
  ],
  controllers: [SinginController],
  providers: [SinginService, Token, DataEncryption, PersonService],
})
export class SinginModule {}
