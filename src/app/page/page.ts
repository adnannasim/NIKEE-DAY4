import { ChangeDetectorRef, Component } from '@angular/core';
import { FakeApi } from '../fake-api';
import { ActivatedRoute } from '@angular/router';


@Component({
  selector: 'app-page',
  imports: [],
  templateUrl: './page.html',
  styleUrl: './page.css',
})
export class Page {
    product: any;
  id: any;

  constructor(private api: FakeApi, private cdr: ChangeDetectorRef, private route: ActivatedRoute) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id');

    this.api.getFakeProductbyId(this.id).subscribe((res: any) => {
      this.product = res;
      this.cdr.detectChanges();
    });
  }
}
