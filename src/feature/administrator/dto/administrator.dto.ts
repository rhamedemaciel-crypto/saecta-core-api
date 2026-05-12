import { Expose } from 'class-transformer';

export default class AdministratorDTO {
  @Expose()
  _id: string;

  @Expose()
  image: string;

  @Expose()
  email: string;

  @Expose()
  code: string;

  @Expose()
  name: string;

  @Expose()
  type: string;
}
