import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { QuestionSchema } from './question.schema';
import { Collections } from '../../shared/constant/collections.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.QUESTION, schema: QuestionSchema },
    ]),
  ],
})
export class QuestionModule {}
