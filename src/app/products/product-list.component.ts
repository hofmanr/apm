import { CurrencyPipe, DatePipe, NgClass, UpperCasePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IProduct } from './product.interface';
import { ConvertToSpacesPipe } from '../shared/convert-to-spaces.pipe';
import { StarComponent } from '../shared/star.component';

@Component({
  selector: 'pm-products',
  imports: [FormsModule, UpperCasePipe, DatePipe, CurrencyPipe, ConvertToSpacesPipe, NgClass, StarComponent],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css',
})
export class ProductListComponent implements OnInit {
  pageTitle: string = 'Product List';
  products: IProduct[] = [
    {
      productId: 2,
      productName: "Garden Cart",
      productCode: "GDN-0023",
      releaseDate: "March 18, 2016",
      description: "15 gallon capacity rolling garden cart",
      price: 32.99,
      starRating: 4.2,
      imageUrl: "assets/images/garden_cart.png",
      discount: 0.2
    },
    {
      productId: 5,
      productName: "Hammer",
      productCode: "TBX-0048",
      releaseDate: "May 21, 2016",
      description: "Curved claw steel hammer",
      price: 8.9,
      starRating: 4.8,
      imageUrl: "assets/images/hammer.png"
    }
  ];
  imageWidth: number = 50;
  imageMargin: number = 2;
  showImage: boolean = false;
  filteredProducts: IProduct[] | undefined;
  private _listFilter: string;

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

  constructor() {
    this.filteredProducts = this.products;
    this._listFilter = '';
  }

  ngOnInit(): void {
    console.log('In OnInit');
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
