import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { MongooseModule } from '@nestjs/mongoose';
import { ClientModule } from './feature/client/client.module';
import { UnitModule } from './feature/unit/unit.module';
import { AdministratorModule } from './feature/administrator/administrator.module';
import { PersonModule } from './shared/schema/base/person/person.module';
import { StudentModule } from './feature/student/student.module';
import { BrokerModule } from './feature/broker/broker.module';
import { ClassModule } from './feature/class/class.module';
import { TestModule } from './feature/test/test.module';
import { ThematicAreaModule } from './feature/thematic-area/thematic-area.module';
import { SubjectModule } from './feature/subject/subject.module';
import { QuestionModule } from './feature/question/question.module';
import { SkillModule } from './feature/skill/skill.module';
import { SinginModule } from './feature/singin/singin.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: ['.env'],
      isGlobal: true,
    }),
    JwtModule.register({
      global: true,
      secret: process.env.TOKEN_KEY,
      signOptions: { expiresIn: Number(process.env.EXPIRE_TOKEN) },
    }),
    MongooseModule.forRoot(`${process.env.MONGO_URI}`),
    ClientModule,
    UnitModule,
    AdministratorModule,
    PersonModule,
    StudentModule,
    BrokerModule,
    ClassModule,
    TestModule,
    ThematicAreaModule,
    SubjectModule,
    QuestionModule,
    SkillModule,
    SinginModule,
  ],
})
export class AppModule {}
