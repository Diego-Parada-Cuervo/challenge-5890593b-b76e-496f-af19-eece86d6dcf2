export class CartEntity {
  constructor(public id: string, public items: ProductEntity[], public state: string) {}
}