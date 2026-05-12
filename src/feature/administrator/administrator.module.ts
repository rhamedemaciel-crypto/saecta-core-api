import { Module } from '@nestjs/common';
import { PersonModule } from '../../shared/schema/base/person/person.module';
import { AdministratorController } from './administrator.controller';
import { AdministratorService } from './administrator.service';
import AdministratorResource from './administrator.resource';
import Token from '../../config/security/token.security';
import GoogleStorage from '../../shared/google/storage.google';
import DataEncryption from '../../config/security/data-encryption.security';

@Module({
  imports: [PersonModule],
  controllers: [AdministratorController],
  providers: [
    Token,
    AdministratorService,
    AdministratorResource,
    GoogleStorage,
    DataEncryption,
  ],
})
export class AdministratorModule {}
