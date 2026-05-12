import { Request } from 'express';
import { diskStorage } from 'multer';

export default {
  storage: diskStorage({
    filename: (req: Request, file: Express.Multer.File, cb) => {
      const fileName = `${Date.now()}${file.originalname.replaceAll(' ', '')}`;
      cb(null, fileName);
    },
  }),
};
