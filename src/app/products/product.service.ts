import { Injectable } from '@angular/core';
import { IProduct } from './product.interface';
import products from '../../api/products/products.json';

// @Injectable({
//   providedIn: 'root',
// })
@Injectable()
export class ProductService {
  getProducts(): IProduct[] {
    return products;
  }
}
