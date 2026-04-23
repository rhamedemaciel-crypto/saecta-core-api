import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ClassSchema } from './class.schema';
import { Collections } from '../../shared/constant/collections.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.CLASS, schema: ClassSchema },
    ]),
  ],
})
export class ClassModule {}
