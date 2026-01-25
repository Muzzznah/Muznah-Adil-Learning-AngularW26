import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarListItems } from './car-list-items';

describe('CarListItems', () => {
  let component: CarListItems;
  let fixture: ComponentFixture<CarListItems>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarListItems]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarListItems);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
