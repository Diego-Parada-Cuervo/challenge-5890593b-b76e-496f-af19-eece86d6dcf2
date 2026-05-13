import { createStore, combineReducers } from 'redux';
import productReducer from './reducers/product.reducer';
import cartReducer from './reducers/cart.reducer';
import orderReducer from './reducers/order.reducer';

const rootReducer = combineReducers({
  product: productReducer,
  cart: cartReducer,
  order: orderReducer,
});

export const store = createStore(rootReducer);