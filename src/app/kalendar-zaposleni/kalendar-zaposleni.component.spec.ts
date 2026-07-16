import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KalendarZaposleni } from './kalendar-zaposleni.component';

describe('KalendarZaposleni', () => {
  let component: KalendarZaposleni;
  let fixture: ComponentFixture<KalendarZaposleni>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KalendarZaposleni],
    }).compileComponents();

    fixture = TestBed.createComponent(KalendarZaposleni);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
