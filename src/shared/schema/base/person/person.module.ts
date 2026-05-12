import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Collections } from '../../../constant/collections.enum';
import { PersonSchema } from './person.schema';
import { AdministratorSchema } from '../../../../feature/administrator/administrator.schema';
import { StudentShema } from '../../../../feature/student/student.schema';
import { BrokerSchema } from '../../../../feature/broker/broker.schema';
import { PersonService } from './person.service';
import { TypePerson } from '../../../enum/type-person.level.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      {
        name: Collections.PERSON,
        schema: PersonSchema,
        discriminators: [
          {
            name: Collections.ADMIN,
            schema: AdministratorSchema,
            value: TypePerson.ADMIN,
          },
          {
            name: Collections.STUDENT,
            schema: StudentShema,
            value: TypePerson.STUDENT,
          },
          {
            name: Collections.BROKER,
            schema: BrokerSchema,
            value: TypePerson.BROKER,
          },
        ],
      },
    ]),
  ],
  exports: [MongooseModule],
  providers: [PersonService],
})
export class PersonModule {}
