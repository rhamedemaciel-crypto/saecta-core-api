import { Injectable } from '@nestjs/common';
import DataEncryption from '../../config/security/data-encryption.security';
import Token from '../../config/security/token.security';
import SingInDTO from './dto/singin.dto';
import { PersonService } from '../../shared/schema/base/person/person.service';
import AccessCredentialsDTO from './dto/access-credentials.dto';

@Injectable()
export class SinginService {
  constructor(
    private readonly personService: PersonService,
    private readonly dataEncyption: DataEncryption,
    private readonly token: Token,
  ) {}

  async toEnter(singIn: SingInDTO) {
    const person = await this.personService.findParameters({
      $or: [{ email: singIn.codeAccess }, { code: singIn.codeAccess }],
    });

    if (
      person.length > 0 &&
      this.dataEncyption.verifyPassword(singIn.password, person[0].password)
    ) {
      return new AccessCredentialsDTO(
        await this.token.generateToken(person[0].code),
      );
    }
    return null;
  }
}
