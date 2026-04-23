import { Module } from '@nestjs/common';
import { PersonModule } from '../../shared/schema/base/person/person.module';

@Module({
  imports: [PersonModule],
})
export class AdministratorModule {}
