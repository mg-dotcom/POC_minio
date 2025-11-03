import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { ProductImage } from './entities/product-image.entity';
import { MinioService } from './minio.service';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
    @InjectRepository(ProductImage)
    private productImageRepo: Repository<ProductImage>,
    private minioService: MinioService,
  ) {}

  async create(data: { title: string; description?: string; price?: number }) {
    const product = this.productRepo.create(data);
    await this.productRepo.save(product);
    return product;
  }

  async findAll() {
    return this.productRepo.find({ relations: ['images'] });
  }

  async findOne(productId: number) {
    const product = await this.productRepo.findOne({
      where: { product_id: productId },
      relations: ['images'],
    });
    if (!product) throw new Error('Product not found');
    return product;
  }

  async updateHeroImage(productId: number, imageUrl: string) {
    const product = await this.productRepo.findOneBy({ product_id: productId });
    if (!product) throw new Error('Product not found');

    product.hero_image = imageUrl;
    await this.productRepo.save(product);
    return product;
  }

  async uploadImage(productId: number, file: Express.Multer.File) {
    const url = await this.minioService.upload(file, productId.toString());

    const product = await this.productRepo.findOneBy({ product_id: productId });
    if (!product) throw new Error('Product not found');

    const image = this.productImageRepo.create({
      path_image: url,
      product,
    });
    await this.productImageRepo.save(image);

    return { success: true, url };
  }

  async uploadMultipleImages(productId: number, files: Express.Multer.File[]) {
    const product = await this.productRepo.findOneBy({ product_id: productId });
    if (!product) throw new Error('Product not found');

    const uploadedImages: { url: string }[] = [];

    for (const file of files) {
      const url = await this.minioService.upload(file, productId.toString());
      const image = this.productImageRepo.create({
        path_image: url,
        product,
      });
      await this.productImageRepo.save(image);
      uploadedImages.push({ url });
    }

    return {
      success: true,
      count: uploadedImages.length,
      images: uploadedImages,
    };
  }
}
