import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Product } from './product.entity';

@Entity()
export class ProductImage {
  @PrimaryGeneratedColumn()
  image_id: number;

  @Column()
  path_image: string;

  @ManyToOne(() => Product, (product) => product.images)
  product: Product;
}
