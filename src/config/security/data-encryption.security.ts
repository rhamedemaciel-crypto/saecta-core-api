import * as Bcrypt from 'bcrypt';
import { createCipheriv, createDecipheriv, randomBytes } from 'node:crypto';

export default class DataEncryption {
  encryptPassword(object: any): any {
    object['password'] = Bcrypt.hashSync(
      String(object['password']),
      Number(process.env.SECRET_KEY),
    );
    return object;
  }

  verifyPassword(password: string, encryptedPassword: string): boolean {
    return Bcrypt.compareSync(password, encryptedPassword);
  }

  encryptField(object: any, field: string) {
    const cipherKey = createCipheriv(
      'aes-128-ocb',
      randomBytes(32),
      randomBytes(16),
    );
    object[field] = cipherKey
      .update(String(object[field]), 'utf-8', 'hex')
      .concat(cipherKey.final('hex'));
    return;
  }

  decryptField(object: any, field: string) {
    const decipherKey = createDecipheriv(
      'aes-128-ocb',
      randomBytes(32),
      randomBytes(16),
    );
    object[field] = decipherKey
      .update(String(object[field]), 'hex', 'utf-8')
      .concat(decipherKey.final('utf-8'));
    return;
  }
}
