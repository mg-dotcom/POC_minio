import {
  Controller,
  Post,
  Get,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
  Param,
  Body,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  // Step 1: สร้าง Product (Product Information)
  @Post()
  async createProduct(
    @Body() body: { title: string; description?: string; price?: number },
  ) {
    return this.productService.create(body);
  }

  // ดูสินค้าทั้งหมด
  @Get()
  async getAllProducts() {
    return this.productService.findAll();
  }

  // ดูสินค้าแต่ละตัว
  @Get(':id')
  async getProduct(@Param('id') productId: number) {
    return this.productService.findOne(productId);
  }

  // Step 2: อัปโหลด Hero Image (รูปหลัก)
  @Post(':id/hero-image')
  @UseInterceptors(FileInterceptor('hero_image'))
  async uploadHeroImage(
    @Param('id') productId: number,
    @UploadedFile() file: Express.Multer.File,
  ) {
    const url = await this.productService.uploadImage(productId, file);
    await this.productService.updateHeroImage(productId, url.url);
    return { success: true, hero_image: url.url };
  }

  // Step 2: อัปโหลด Detail Images (รูปรายละเอียด หลายรูป)
  @Post(':id/detail-images')
  @UseInterceptors(FilesInterceptor('detail_images', 5))
  async uploadDetailImages(
    @Param('id') productId: number,
    @UploadedFiles() files: Express.Multer.File[],
  ) {
    return this.productService.uploadMultipleImages(productId, files);
  }

  // อัปโหลดรูปเดี่ยว (สำหรับเพิ่มรูปทีหลัง)
  @Post('upload/:id')
  @UseInterceptors(FileInterceptor('file'))
  async uploadImage(
    @UploadedFile() file: Express.Multer.File,
    @Param('id') productId: number,
  ) {
    return this.productService.uploadImage(productId, file);
  }
}
