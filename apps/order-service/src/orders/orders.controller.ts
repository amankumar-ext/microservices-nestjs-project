import { Controller, Get } from '@nestjs/common';
const orders = [
  {
    id: 1,
    userId: 1,
    productId: 1,
    orderDate: '05-08-2025',
  },
  {
    id: 2,
    userId: 1,
    productId: 2,
    orderDate: '05-08-2025',
  },
  {
    id: 3,
    userId: 2,
    productId: 3,
    orderDate: '05-08-2025',
  },
];

@Controller('orders')
export class OrdersController {
  @Get()
  async getOrders() {
    return orders;
  }
}
