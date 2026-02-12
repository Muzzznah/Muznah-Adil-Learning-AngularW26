import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyCar } from './modify-car';

describe('ModifyCar', () => {
  let component: ModifyCar;
  let fixture: ComponentFixture<ModifyCar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifyCar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifyCar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
