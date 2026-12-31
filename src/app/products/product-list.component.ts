import { CurrencyPipe, DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct } from './product.interface';
import { ConvertToSpacesPipe } from '../shared/convert-to-spaces.pipe';
import { StarComponent } from '../shared/star.component';
import { ProductService } from './product.service';

@Component({
  selector: 'pm-products',
  imports: [FormsModule, UpperCasePipe, DatePipe, CurrencyPipe, ConvertToSpacesPipe, NgClass, StarComponent],
  providers: [ProductService],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent implements OnInit {
  pageTitle: string = 'Product List';
  products: IProduct[] = [];
  imageWidth: number = 50;
  imageMargin: number = 2;
  showImage: boolean = false;
  filteredProducts: IProduct[] | undefined;
  private _listFilter: string = '';
  private productService: ProductService = inject(ProductService);

  public get listFilter(): string {
    return this._listFilter;
  }
  public set listFilter(value: string) {
    this._listFilter = value;
    this.filteredProducts = this.listFilter ? this.performListFilter(this.listFilter) : this.products;
  }

  performListFilter(filterBy: string): IProduct[] {
    filterBy = filterBy.toLocaleLowerCase();
    return this.products.filter((product: IProduct) =>
      product.productName.toLocaleLowerCase().indexOf(filterBy) != -1
    );
  }

  // constructor(private productService: ProductService) {
  // }

  ngOnInit(): void {
    this.products = this.productService.getProducts();
    this.filteredProducts = this.products;
  }

  toggleImage() {
    this.showImage = !this.showImage;
  }

  getPricesClasses(product: IProduct): { [klass: string]: boolean; } {
    return { 'strikethrough': product.discount !== undefined && product.discount > 0 };
  }

  onRatingClicked(rating: number) {
    console.log(`The rating ${rating} was clicked!`);
  }
}
