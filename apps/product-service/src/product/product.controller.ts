import { Controller, Get } from '@nestjs/common';

const products = [
  {
    id: 1,
    userId: 1,
    publishDate: '05-08-2025',
    price: 200,
  },
  {
    id: 2,
    userId: 1,
    publishDate: '05-08-2025',
    price: 800,
  },
  {
    id: 3,
    userId: 2,
    publishDate: '05-08-2025',
    price: 400,
  },
  {
    id: 4,
    userId: 2,
    publishDate: '05-08-2025',
    price: 300,
  },
  {
    id: 5,
    userId: 3,
    publishDate: '05-08-2025',
    price: 700,
  },
  {
    id: 6,
    userId: 3,
    publishDate: '05-08-2025',
    price: 340,
  },
  {
    id: 7,
    userId: 4,
    publishDate: '06-08-2025',
    price: 700,
  },
  {
    id: 8,
    userId: 5,
    publishDate: '07-08-2025',
    price: 400,
  },
  {
    id: 9,
    userId: 6,
    publishDate: '08-08-2025',
    price: 300,
  },
];

@Controller('product')
export class ProductController {
  @Get()
  async getProduct(id: number) {
    return products.find((product) => product.id === id);
  }
}
