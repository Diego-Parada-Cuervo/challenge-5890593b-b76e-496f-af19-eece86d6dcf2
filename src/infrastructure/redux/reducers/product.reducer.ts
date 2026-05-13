import { ProductEntity } from '../../domain/entities/product.entity';

const initialState = {
  products: [],
};

export function productReducer(state = initialState, action) {
  switch (action.type) {
    case 'UPDATE_PRODUCT_STATE':
      return {
       ...state,
        products: [...state.products, action.payload],
      };
    default:
      return state;
  }
}