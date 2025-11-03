import { Injectable, OnModuleInit } from '@nestjs/common';
import * as Minio from 'minio';

@Injectable()
export class MinioService implements OnModuleInit {
  private client: Minio.Client;
  private bucket = 'product-images';

  onModuleInit() {
    this.client = new Minio.Client({
      endPoint: 'localhost',
      port: 9000,
      useSSL: false,
      accessKey: 'minioadmin',
      secretKey: 'minioadmin',
    });
  }

  async upload(file: Express.Multer.File, folder: string): Promise<string> {
    const objectName = `${folder}/${file.originalname}`;
    await this.client.putObject(this.bucket, objectName, file.buffer);
    return `http://localhost:9000/${this.bucket}/${objectName}`;
  }
}
