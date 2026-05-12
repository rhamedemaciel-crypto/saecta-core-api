export class FileDTO {
  file: Buffer;
  data: Express.Multer.File;

  constructor(file: Buffer, data: Express.Multer.File) {
    this.file = file;
    this.data = data;
  }
}
