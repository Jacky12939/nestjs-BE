import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
} from '@nestjs/common';

import { ProductService } from './product.service';
import { ProductType } from './types/productType';
import { CreateProductReq } from './requests/create-product.req';

@Controller('/v1/product')
export class ProductController {
  public constructor(private readonly productsService: ProductService) {}

  @Get()
  getProducts(): ProductType[] {
    return this.productsService.getAll();
  }

  @Get('/:id')
  getProductById(@Param('id') id: string): ProductType {
    return this.productsService.getById(id);
  }

  @Post()
  createProduct(@Body() req: CreateProductReq): ProductType {
    return this.productsService.create(req);
  }

  @Put('/:id')
  updateProduct(
    @Param('id') id: string,
    @Body() req: CreateProductReq,
  ): ProductType {
    return this.productsService.update(id, req);
  }

  @Delete('/:id')
  deleteProduct(@Param('id') id: string): ProductType {
    return this.productsService.delete(id);
  }
}
