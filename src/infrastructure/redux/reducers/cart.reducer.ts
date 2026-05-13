import { CartEntity } from '../../domain/entities/cart.entity';

const initialState = {
  carts: [],
};

export function cartReducer(state = initialState, action) {
  switch (action.type) {
    case 'UPDATE_CART_STATE':
      return {
       ...state,
        carts: [...state.carts, action.payload],
      };
    default:
      return state;
  }
}