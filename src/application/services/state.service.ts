import { Injectable } from '@nestjs/common';
import { Store } from 'redux';
import { ProductEntity } from '../entities/product.entity';
import { CartEntity } from '../entities/cart.entity';
import { OrderEntity } from '../entities/order.entity';

@Injectable()
export class StateService {
  constructor(private readonly store: Store) {}

  updateProductState(product: ProductEntity) {
    this.store.dispatch({ type: 'UPDATE_PRODUCT_STATE', payload: product });
  }

  updateCartState(cart: CartEntity) {
    this.store.dispatch({ type: 'UPDATE_CART_STATE', payload: cart });
  }

  updateOrderState(order: OrderEntity) {
    this.store.dispatch({ type: 'UPDATE_ORDER_STATE', payload: order });
  }
}