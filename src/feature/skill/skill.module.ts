import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SkillSchema } from './skill.schema';
import { Collections } from '../../shared/constant/collections.enum';
import { SkillController } from './skill.controller';
import { SkillService } from './skill.service';
import { SubjectModule } from '../subject/subject.module';
import SkillResource from './skill.resource';
import Token from '../../config/security/token.security';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.SKILL, schema: SkillSchema },
    ]),
    SubjectModule,
  ],
  controllers: [SkillController],
  providers: [SkillService, Token, SkillResource],
})
export class SkillModule {}
