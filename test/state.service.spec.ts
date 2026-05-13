import { TestBed } from '@nestjs/testing';
import { StateService } from '../src/application/services/state.service';
import { Store } from 'redux';
import { ProductEntity } from '../src/domain/entities/product.entity';

describe('StateService', () => {
  let service: StateService;
  let store: Store;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      providers: [StateService, { provide: Store, useValue: { dispatch: jest.fn() } }],
    }).compile();

    service = TestBed.get(StateService);
    store = TestBed.get(Store);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should update product state', () => {
    const product = new ProductEntity('1', 'Product 1', 100, 'available');
    service.updateProductState(product);
    expect(store.dispatch).toHaveBeenCalledWith({
      type: 'UPDATE_PRODUCT_STATE',
      payload: product,
    });
  });
});