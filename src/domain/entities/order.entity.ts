export class OrderEntity {
  constructor(public id: string, public items: ProductEntity[], public state: string) {}
}