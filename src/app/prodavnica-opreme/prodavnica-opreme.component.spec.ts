import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProdavnicaOpreme } from './prodavnica-opreme.component';

describe('ProdavnicaOpreme', () => {
  let component: ProdavnicaOpreme;
  let fixture: ComponentFixture<ProdavnicaOpreme>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProdavnicaOpreme],
    }).compileComponents();

    fixture = TestBed.createComponent(ProdavnicaOpreme);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
