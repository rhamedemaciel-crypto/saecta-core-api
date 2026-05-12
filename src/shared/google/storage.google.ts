import { Bucket, Storage } from '@google-cloud/storage';
import { FileDTO } from '../dto/file.dto';

export default class GoogleStorage {
  constructor(
    private readonly bucket: Bucket = new Storage({
      keyFilename: 'googlekey.json',
    }).bucket(`${process.env.BUCKET_STORAGE}`),
  ) {}

  public async upload(path: string, file: FileDTO): Promise<boolean> {
    try {
      await this.bucket.file(`${path}/${file.data.filename}`).save(file.file);
      return true;
    } catch {
      return false;
    }
  }

  public async getSignedUrl(path: string): Promise<string | null> {
    try {
      const [url] = await this.bucket.file(path).getSignedUrl({
        version: 'v4',
        action: 'read',
        expires: Date.now() + 70 * 60 * 1000,
      });
      return url;
    } catch {
      return null;
    }
  }

  public async delete(path: string): Promise<boolean> {
    const fileExists = await this.bucket.file(path).exists();
    if (fileExists) {
      try {
        await this.bucket.file(path).delete();
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }
}
