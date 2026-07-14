import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DodavanjeAzuriranjeObjekta } from './dodavanje-azuriranje-objekta.component';

describe('DodavanjeAzuriranjeObjekta', () => {
  let component: DodavanjeAzuriranjeObjekta;
  let fixture: ComponentFixture<DodavanjeAzuriranjeObjekta>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DodavanjeAzuriranjeObjekta],
    }).compileComponents();

    fixture = TestBed.createComponent(DodavanjeAzuriranjeObjekta);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
