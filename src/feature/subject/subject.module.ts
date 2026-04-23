import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SubjectSchema } from './subject.schema';
import { Collections } from '../../shared/constant/collections.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.SUBJECT, schema: SubjectSchema },
    ]),
  ],
})
export class SubjectModule {}
