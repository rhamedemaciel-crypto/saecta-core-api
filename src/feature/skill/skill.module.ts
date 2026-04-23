import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { SkillSchema } from './skill.schema';
import { Collections } from '../../shared/constant/collections.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.SKILL, schema: SkillSchema },
    ]),
  ],
})
export class SkillModule {}
