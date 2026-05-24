import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Corrosel } from './corrosel';

describe('Corrosel', () => {
  let component: Corrosel;
  let fixture: ComponentFixture<Corrosel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Corrosel],
    }).compileComponents();

    fixture = TestBed.createComponent(Corrosel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
