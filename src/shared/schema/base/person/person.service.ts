import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Collections } from '../../../constant/collections.enum';
import { Person } from './person.schema';

@Injectable()
export class PersonService {
  constructor(
    @InjectModel(Collections.PERSON)
    private readonly personModel: Model<Person>,
  ) {}

  async findParameters(parameters: object) {
    return await this.personModel.find(parameters).exec();
  }
}
