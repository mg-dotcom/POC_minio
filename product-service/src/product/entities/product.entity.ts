import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';
import { ProductImage } from './product-image.entity';

@Entity()
export class Product {
  @PrimaryGeneratedColumn()
  product_id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column('decimal', { nullable: true })
  price: number;

  @Column({ nullable: true })
  hero_image: string;

  @OneToMany(() => ProductImage, (img) => img.product)
  images: ProductImage[];
}
