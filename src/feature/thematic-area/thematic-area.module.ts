import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ThematicAreaSchema } from './thematic-area.schema';
import { Collections } from '../../shared/constant/collections.enum';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Collections.THEMATIC_AREA, schema: ThematicAreaSchema },
    ]),
  ],
})
export class ThematicAreaModule {}
