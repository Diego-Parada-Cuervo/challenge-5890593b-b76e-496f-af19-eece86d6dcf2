import { OrderEntity } from '../../domain/entities/order.entity';

const initialState = {
  orders: [],
};

export function orderReducer(state = initialState, action) {
  switch (action.type) {
    case 'UPDATE_ORDER_STATE':
      return {
       ...state,
        orders: [...state.orders, action.payload],
      };
    default:
      return state;
  }
}