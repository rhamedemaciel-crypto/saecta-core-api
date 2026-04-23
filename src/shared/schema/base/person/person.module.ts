import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Collections } from '../../../constant/collections.enum';
import { PersonSchema } from './person.schema';
import { AdministratorSchema } from '../../../../feature/administrator/administrator.schema';
import { StudentShema } from '../../../../feature/student/student.schema';
import { BrokerSchema } from '../../../../feature/broker/broker.schema';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Collections.PERSON,
        schema: PersonSchema,
        discriminators: [
          { name: Collections.ADMIN, schema: AdministratorSchema },
          { name: Collections.STUDENT, schema: StudentShema },
          { name: Collections.BROKER, schema: BrokerSchema },
        ],
      },
    ]),
  ],
  exports: [MongooseModule],
})
export class PersonModule {}
