import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductService } from './product.service';
import { ProductController } from './product.controller';
import { Product } from './entities/product.entity';
import { ProductImage } from './entities/product-image.entity';
import { MinioService } from './minio.service';

@Module({
  imports: [TypeOrmModule.forFeature([Product, ProductImage])], // นำ Entity มาใช้ในโมดูลนี้
  controllers: [ProductController], // จัดการเส้นทาง API เช่น /products
  providers: [ProductService, MinioService], // บริการหลักของโมดูลนี้
  exports: [ProductService], // ถ้ามีโมดูลอื่นต้องใช้ service นี้
})
export class ProductModule {}
