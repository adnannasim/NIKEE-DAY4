import { ChangeDetectorRef, Component } from '@angular/core';
import { Card } from '../card/card';
import { productData } from '../ProductData';
import { FakeApi } from '../fake-api';

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrls: ['./product.css'],
})
export class Product {
  data: any[] = [];
  constructor(private api: FakeApi, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.api.getFakeProducts().subscribe((res: any) => {
      this.data = res;
      this.cdr.detectChanges();
    });
  }
}
