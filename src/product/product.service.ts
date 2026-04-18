import { Injectable, NotFoundException } from '@nestjs/common';
import { ProductType } from './types/productType';
import { CreateProductReq } from './requests/create-product.req';

@Injectable()
export class ProductService {
  private products: ProductType[] = [];

  getById(productId: string): ProductType {
    const product = this.products.find((p) => p.id === productId);

    if (!product) throw new NotFoundException('product not found');
    return product;
  }

  getAll(): ProductType[] {
    return this.products;
  }

  create(req: CreateProductReq): ProductType {
    const product = new ProductType();
    product.id = crypto.randomUUID();
    product.name = req.name;
    product.description = req.description;
    product.category = req.category;
    product.price = req.price;
    product.createdAt = new Date().toISOString();
    product.updatedAt = new Date().toISOString();
    this.products.push(product);
    return product;
  }

  update(productId: string, req: Partial<CreateProductReq>): ProductType {
    const product = this.products.find((p) => p.id === productId);

    if (!product) {
      throw new NotFoundException('product not found');
    }

    if (req.name !== undefined) product.name = req.name;
    if (req.description !== undefined) product.description = req.description;
    if (req.category !== undefined) product.category = req.category;
    if (req.price !== undefined) product.price = req.price;

    product.updatedAt = new Date().toISOString();

    return product;
  }

  delete(productId: string): ProductType {
    const index = this.products.findIndex((p) => p.id === productId);

    if (index === -1) {
      throw new NotFoundException('product not found');
    }

    const deletedProduct = this.products[index];
    this.products.splice(index, 1);

    return deletedProduct;
  }
}
