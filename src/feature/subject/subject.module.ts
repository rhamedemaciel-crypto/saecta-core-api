import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SubjectSchema } from './subject.schema';
import { Collections } from '../../shared/constant/collections.enum';
import { SubjectController } from './subject.controller';
import { SubjectService } from './subject.service';
import SubjectResource from './subject.resource';
import Token from '../../config/security/token.security';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.SUBJECT, schema: SubjectSchema },
    ]),
  ],
  controllers: [SubjectController],
  providers: [SubjectService, Token, SubjectResource],
  exports: [SubjectService],
})
export class SubjectModule {}
