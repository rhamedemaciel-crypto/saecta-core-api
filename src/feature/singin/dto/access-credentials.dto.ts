export default class AccessCredentialsDTO {
  token: string;
  date: Date;

  constructor(token: string) {
    this.token = 'Bearer '.concat(token);
    this.date = new Date();
  }
}
