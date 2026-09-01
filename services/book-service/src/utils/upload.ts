import multer from 'multer';
import path from 'path';
import fs from 'fs';
import type { Request } from 'express';

const UPLOAD_DIR = process.env.UPLOAD_DIR || '/app/uploads';

if (!fs.existsSync(UPLOAD_DIR)) {
  fs.mkdirSync(UPLOAD_DIR, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (_req: Request, _file: any, cb: any) => {
    cb(null, UPLOAD_DIR);
  },
  filename: (_req: Request, file: any, cb: any) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`;
    cb(null, unique);
  },
});

const fileFilter = (_req: Request, file: any, cb: any) => {
  const allowedImages = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
  const allowedPdfs = ['application/pdf'];
  if (allowedImages.includes(file.mimetype) || allowedPdfs.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Only images and PDFs are allowed'));
  }
};

export const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 20 * 1024 * 1024 }, // 20 MB
});

export function uploadUrl(filename: string) {
  return `/uploads/${filename}`;
}
